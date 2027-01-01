import assert from "node:assert/strict";
import test from "node:test";
import { literacyCorpus } from "../netlify-functions/_shared/literacy-corpus.mjs";
import { verify } from "../netlify-functions/literacy-verify.mjs";

function attempt(lessonId, activity, answer, checks) {
  const {version, skillIds} = literacyCorpus[lessonId];
  const values = Object.values(checks);
  const fraction = values.filter(Boolean).length / values.length;
  return {
    schemaVersion: 1, source: "literacydojo", attemptId: "partial-" + activity.id,
    lessonId, lessonVersion: version, skillIds, activityId: activity.id,
    activityType: activity.type, timestamp: "2027-01-01T12:00:00Z",
    verifierRequired: true, deterministicChecks: checks, answer,
    score: Math.round(fraction * 100) / 100, pass: fraction >= 0.75,
  };
}

for (const id of ["l04-a1", "l07-a2", "l08-a2", "l12-a3", "l32-a1"]) {
  test(id + " rejects an empty selection even when three of four checks match", () => {
    const lessonId = id.split("-")[0];
    const activity = literacyCorpus[lessonId].activities.find(a => a.id === id);
    const [correct] = activity.evaluation.correctOptionIds;
    const options = activity.data.options.map(o => o.id);
    for (const selected of [[], [correct, options.find(o => o !== correct)]]) {
      const checks = Object.fromEntries(options.map(o => [o, selected.includes(o) === (o === correct)]));
      const record = attempt(lessonId, activity, {optionIds: selected}, checks);
      assert.equal(record.score, 0.75);
      assert.equal(verify(record).verdict, "FAIL");
    }
  });
}

test("a truncated ordering or incomplete safety labeling cannot earn a public receipt", () => {
  const sort = literacyCorpus.l01.activities[1];
  const labels = literacyCorpus.l12.activities[0];
  const order = sort.evaluation.expectedOrder;
  const entries = Object.entries(labels.evaluation.classification);
  for (const record of [
    attempt("l01", sort, {orderedIds: order.slice(0, -1)},
      Object.fromEntries(order.map((id, i) => [id, i < order.length - 1]))),
    attempt("l12", labels, {labels: Object.fromEntries(entries.slice(1))},
      Object.fromEntries(entries.map(([id], i) => [id, i > 0]))),
  ]) {
    assert.equal(record.pass, true);
    assert.equal(verify(record).verdict, "FAIL");
  }
});
