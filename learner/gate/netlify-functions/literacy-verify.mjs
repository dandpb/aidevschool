import { createHash } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
import { literacyCorpus } from "./_shared/literacy-corpus.mjs";
import { validateLiteracyStructure, recomputeLiteracyEvidence } from "./dojo-verification-bridge.mjs";

const SOURCE = "independent-literacy-verifier";
const VERSION = "2-netlify-ia-pratica";
const MAX_BODY_BYTES = 65_536;

// Only IA Prática is public here. Dev lessons share the corpus but use the OS.
const PUBLIC_LESSONS = new Set([
  "l01", "l02", "l03", "l04", "l05", "l06", "l07", "l08", "l09", "l10", "l11", "l12",
  "l13", "l14", "l18", "l19", "l20", "l24", "l25", "l26", "l30", "l31", "l32",
]);

function stable(value) {
  if (Array.isArray(value)) return `[${value.map(stable).join(",")}]`;
  if (value !== null && typeof value === "object") {
    return `{${Object.entries(value)
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([key, item]) => `${JSON.stringify(key)}:${stable(item)}`)
      .join(",")}}`;
  }
  return JSON.stringify(value);
}

function digest(record) {
  const { timestamp: _timestamp, ...fields } = record;
  return createHash("sha256").update(stable(fields)).digest("hex");
}

function identity(record) {
  return {
    lesson_id: typeof record?.lessonId === "string" ? record.lessonId : "",
    lesson_version: Number.isInteger(record?.lessonVersion) ? record.lessonVersion : 0,
    activity_id: typeof record?.activityId === "string" ? record.activityId : "",
    attempt_id: typeof record?.attemptId === "string" ? record.attemptId : "",
  };
}

function receipt(record, independentPass, errors) {
  return {
    verdict: independentPass ? "PASS" : "FAIL",
    context_isolated: true,
    source: SOURCE,
    verifier_version: VERSION,
    verified_at: new Date().toISOString(),
    evidence_digest: record && typeof record === "object" ? digest(record) : "",
    ...identity(record),
    independent_pass: independentPass,
    mastery_eligible: independentPass,
    producer_writes_mastered: false,
    max_producer_claim: "completed",
    errors,
  };
}

// The shared evaluator scores partial attempts. Reject invented or duplicate
// identifiers before scoring so an ignored extra option cannot earn a receipt.
function knownIds(activity, answer) {
  const { data, type } = activity;
  const subset = (ids, items) => Array.isArray(ids) && new Set(ids).size === ids.length
    && ids.every(id => items.some(item => item.id === id));
  switch (type) {
    case "choice":
      // Mirror the public radio or checkbox control before scoring.
      return subset(answer.optionIds, data.options) && answer.optionIds.length > 0
        && (data.multiSelect === true || answer.optionIds.length === 1);
    case "sort":
      // The existing l02-a3 v4 contract explicitly accepts a 4/5 prefix.
      return subset(answer.orderedIds, data.items)
        && (answer.orderedIds.length === data.items.length || activity.id === "l02-a3");
    case "missing_context": return subset(answer.contextIds, data.contextOptions);
    case "output_comparison":
      return subset(answer.criterionIds, data.criteria)
        && data.outputs.some(output => output.id === answer.outputId);
    case "safety_classification":
      return Object.keys(answer.labels ?? {}).length === data.items.length
        && subset(Object.keys(answer.labels), data.items);
    case "rubric_review":
      return Object.keys(answer.verdicts ?? {}).length === data.criteria.length
        && subset(Object.keys(answer.verdicts), data.criteria);
    default: return false;
  }
}

export function verify(record) {
  if (!record || typeof record !== "object" || Array.isArray(record)) {
    return receipt(null, false, ["evidence must be a JSON object"]);
  }
  const lesson = PUBLIC_LESSONS.has(record.lessonId) && literacyCorpus[record.lessonId];
  const activity = lesson && lesson.activities.find(item => item.id === record.activityId);
  if (!activity || record.lessonVersion !== lesson.version || record.activityType !== activity.type) {
    // Preserve the diagnostic used by existing l02 clients and regression tests.
    return receipt(record, false, [record.lessonId === "l02"
      ? "evidence identity is not the fixed l02 v4 verifier contract"
      : "unknown public lesson, version or activity"]);
  }
  if (validateLiteracyStructure(record).length || !record.answer || !knownIds(activity, record.answer)) {
    return receipt(record, false, ["invalid evidence or unsupported structured answer"]);
  }
  const [result, errors] = recomputeLiteracyEvidence(record);
  // Standalone checks are typed. The Python-compatible bridge also compares
  // booleans numerically, which would otherwise let 1 stand in for true here.
  if (result && !errors.length && !isDeepStrictEqual(record.deterministicChecks, result.deterministicChecks)) {
    errors.push("producer deterministicChecks does not match independent recomputation");
  }
  if (activity.type === "missing_context" && result?.pass && !Object.values(result.deterministicChecks)
    .every(value => value === true || value === 0)) {
    errors.push("missing context requires all criteria without extra selections");
  }
  return receipt(record, result?.pass === true && errors.length === 0, errors);
}

export default async (request) => {
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "method not allowed" }), {
      status: 405,
      headers: { "content-type": "application/json", allow: "POST" },
    });
  }
  const body = await request.text();
  if (new TextEncoder().encode(body).byteLength > MAX_BODY_BYTES) {
    return new Response(JSON.stringify({ error: "payload too large" }), { status: 413 });
  }
  let record;
  try {
    record = JSON.parse(body);
  } catch {
    record = null;
  }
  return new Response(JSON.stringify(verify(record)), {
    status: 200,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
};
