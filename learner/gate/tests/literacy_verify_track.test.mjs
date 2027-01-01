import assert from "node:assert/strict";
import test from "node:test";
import { literacyCorpus } from "../netlify-functions/_shared/literacy-corpus.mjs";
import handler, { verify } from "../netlify-functions/literacy-verify.mjs";

const track = "l01 l02 l03 l04 l05 l06 l07 l08 l09 l10 l11 l12 l13 l14 l18 l19 l20 l24 l25 l26 l30 l31 l32".split(" ");

function correctAttempt(lessonId, activity) {
  const { version, skillIds } = literacyCorpus[lessonId];
  const { id, data, type, evaluation: rules } = activity;
  const checks = (ids) => Object.fromEntries(ids.map(key => [key, true]));
  const all = (items) => checks(items.map(item => item.id));
  const [answer, deterministicChecks] = {
    choice: () => [{optionIds: rules.correctOptionIds}, all(data.options)],
    sort: () => [{orderedIds: rules.expectedOrder}, all(data.items)],
    missing_context: () => [
      {contextIds: rules.requiredContextIds},
      {...checks(rules.requiredContextIds), noExtraContext: 0},
    ],
    output_comparison: () => [
      {outputId: rules.betterOutputId, criterionIds: rules.requiredCriterionIds},
      {betterOutputId: true, ...checks(rules.requiredCriterionIds), noExtraCriteria: 0},
    ],
    safety_classification: () => [{labels: rules.classification}, all(data.items)],
    rubric_review: () => [{verdicts: rules.expectedVerdicts}, all(data.criteria)],
  }[type]();
  return {
    schemaVersion: 1, source: "literacydojo", attemptId: "test-" + id,
    lessonId, lessonVersion: version, skillIds, activityType: type, activityId: id,
    score: 1, pass: true, verifierRequired: true, deterministicChecks, answer,
    context: "initial", timestamp: "2027-01-01T00:00:00.000Z",
  };
}

for (const lessonId of track) {
  test(lessonId + " independently verifies each structured attempt", async () => {
    const structured = literacyCorpus[lessonId].activities.filter(a => a.type !== "prompt_builder");
    assert.ok(structured.length > 0);
    for (const activity of structured) {
      const record = correctAttempt(lessonId, activity);
      const response = await handler(new Request("https://example.invalid/", {
        method: "POST", body: JSON.stringify(record),
      }));
      assert.equal(response.status, 200);
      assert.equal(response.headers.get("cache-control"), "no-store");
      const result = await response.json();
      assert.equal(result.verdict, "PASS", activity.id + ": " + result.errors.join(", "));
      assert.equal(result.independent_pass, true);
      assert.equal(result.attempt_id, record.attemptId);
      assert.equal(result.lesson_version, record.lessonVersion);
      assert.equal(result.activity_id, activity.id);
      assert.equal(result.producer_writes_mastered, false);
      assert.equal(result.max_producer_claim, "completed");
      assert.notEqual(result.evidence_digest, verify({...record, attemptId: "another"}).evidence_digest);
      for (const change of [
        {answer: {}}, {pass: false}, {score: 0}, {deterministicChecks: {}},
        {lessonVersion: 0}, {skillIds: []}, {activityId: [activity.id]}, {attemptId: ""},
        {activityType: "other"}, {verifierRequired: false}, {verifier: {verdict: "PASS"}},
      ]) {
        const rejected = verify({...record, ...change});
        assert.equal(rejected.verdict, "FAIL", activity.id + " " + JSON.stringify(change));
        assert.equal(rejected.mastery_eligible, false);
      }
    }
  });
}

test("fails closed for out-of-track lessons, malformed answers and fabricated passes", () => {
  const valid = correctAttempt("l01", literacyCorpus.l01.activities[0]);
  const text = literacyCorpus.l07.activities[2];
  const option = valid.answer.optionIds[0];
  for (const record of [
    correctAttempt("l15", literacyCorpus.l15.activities[0]),
    {...valid, answer: {optionIds: [option, "unknown"]}},
    {...valid, answer: {optionIds: [option, option]}},
    {...valid, answer: {optionIds: []}},
    {...valid, deterministicChecks: {...valid.deterministicChecks, [option]: 1}},
    {...valid, lessonId: "l07", lessonVersion: literacyCorpus.l07.version,
      skillIds: literacyCorpus.l07.skillIds, activityId: text.id,
      activityType: text.type, answer: {values: {field: "private"}}},
    null, [], "invalid", {...valid, lessonId: "__proto__"},
  ]) {
    const receipt = verify(record);
    assert.equal(receipt.verdict, "FAIL");
    assert.equal(receipt.independent_pass, false);
    assert.ok(!JSON.stringify(receipt).includes("private"));
  }
});
