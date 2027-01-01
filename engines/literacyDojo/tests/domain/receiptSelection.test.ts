import { expect, test } from "vitest";
import { lessons, modules } from "../../src/data/generated/lessons";
import type { LiteracyEvidenceRecord } from "../../src/domain/evidence";
import { canVerifyAttempt } from "../../src/domain/verification";

const attempt: LiteracyEvidenceRecord = {
  schemaVersion: 1,
  source: "literacydojo",
  attemptId: "structured",
  lessonId: "l07",
  lessonVersion: 1,
  activityId: "l07-a2",
  activityType: "choice",
  skillIds: ["pedir"],
  score: 1,
  pass: true,
  timestamp: "2027-01-01T00:00:00Z",
  verifierRequired: true,
  deterministicChecks: { option: true },
  answer: { optionIds: ["option"] },
};

test("only a passing structured attempt can replace the previous receipt candidate", () => {
  expect(canVerifyAttempt(attempt)).toBe(true);
  expect(canVerifyAttempt({ ...attempt, pass: false })).toBe(false);
  expect(canVerifyAttempt({ ...attempt, answer: undefined })).toBe(false);
  expect(canVerifyAttempt({ ...attempt, answer: { values: { text: "private" } } })).toBe(false);
});

test("each public lesson offers a structured attempt, including l07 before its free text", () => {
  const ids = modules
    .filter((module) => module.journey === "ia_pratica")
    .flatMap((module) => module.lessons.map((lesson) => lesson.id));
  expect(ids).toHaveLength(23);
  for (const id of ids) {
    const lesson = lessons.find((item) => item.id === id);
    const structured = lesson?.activities.filter((item) => item.type !== "prompt_builder");
    expect(structured?.length, id).toBeGreaterThan(0);
    if (id === "l07") expect(structured?.at(-1)?.id).toBe("l07-a2");
  }
});
