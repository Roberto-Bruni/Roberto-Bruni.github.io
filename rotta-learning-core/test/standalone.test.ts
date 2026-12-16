import test from "node:test";
import assert from "node:assert/strict";
import { validateExternalCertificate } from "../src/lib/certificates.ts";
import { studyEstimate, isValidWeeklyHours } from "../src/lib/study.ts";
import { LESSONS, PATHS, LEVELS } from "../src/content/curriculum.ts";
import { isValidScore, isPassingScore } from "../src/lib/assessment.ts";

test("non accetta punteggi non finiti o oltre il massimo", () => {
  for (const score of [NaN, Infinity, -1, 101]) {
    assert.equal(isValidScore(score), false);
    assert.equal(isPassingScore(score), false);
  }
});
test("stima con quattro ore settimanali e senza preferenze", () => {
  const empty = { passedLessons: new Set<string>(), approvedLevels: new Set<string>() };
  const p = studyEstimate("ux", empty, 4);
  assert.equal(p.lessonsLeft, 12);
  assert.equal(p.courseworkLeft, 3);
  assert.equal(p.weeks, Math.ceil(p.minutesLeft / 240));
  assert.equal(studyEstimate("ux", empty, null).weeks, null);
  assert.equal(isValidWeeklyHours(0), false);
});
test("URL esterni devono usare HTTPS; la data non può essere futura", () => {
  const base = { title: "Certificato", provider: "Esempio", url:"https://example.com/course", issuedOn:"2026-01-01" };
  const date = new Date("2026-12-16T00:00:00Z");
  assert.equal(validateExternalCertificate(base, date).ok, true);
  assert.equal(validateExternalCertificate({ ...base, url: "http://example.com" }, date).ok, false);
  assert.equal(validateExternalCertificate({ ...base, issuedOn: "2027-01-01" }, date).ok, false);
});
test("metadati del curriculum coerenti", () => {
  assert.equal(PATHS.length, 4);
  assert.equal(LEVELS.length, 12);
  assert.equal(LESSONS.length, 48);
  assert.equal(new Set(LESSONS.map(x => x.id)).size, LESSONS.length);
});
