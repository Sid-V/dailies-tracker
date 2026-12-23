import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { completeLesson, lessonsOn, readProgress, resetLessons, saveTrivia } from '../atlas/progress.js';
import { withLinks } from '../atlas/wiki.js';
import { emptyData, findEntry, gamesDueOn, merge, setEntry, withDefaults } from '../js/model.js';
import { gameStats } from '../js/stats.js';

const at = (iso) => new Date(iso);
const DAY = '2026-12-23';

test('atlas: one lesson completes the day, and more lessons are kept without changing the streak', () => {
  let d = completeLesson(withDefaults(emptyData()), 'australia', 2, DAY);
  d = completeLesson(d, 'peru', 3, DAY);
  assert.ok(findEntry(d, 'atlas', DAY));
  assert.deepEqual(lessonsOn(d, DAY).sort(), ['australia', 'peru']);
  assert.equal(gameStats(d, 'atlas', DAY).current, 1);
});

test('atlas: different lessons finished on two devices the same day both survive a merge', () => {
  const start = withDefaults(emptyData());
  const phone = completeLesson(start, 'australia', 3, DAY, at('2026-12-23T18:00:00Z'));
  const desktop = completeLesson(start, 'peru', 1, DAY, at('2026-12-23T19:00:00Z'));
  assert.deepEqual([...readProgress(merge(phone, desktop)).done].sort(), ['australia', 'peru']);
});

test('atlas: repeating a lesson keeps the better score and a manual check-off', () => {
  let d = setEntry(emptyData(), { gameId: 'atlas', day: DAY, source: 'manual' });
  d = completeLesson(d, 'peru', 3, DAY);
  d = completeLesson(d, 'peru', 1, DAY);
  assert.equal(findEntry(d, 'atlas:peru', DAY).score, 3);
  assert.equal(findEntry(d, 'atlas', DAY).source, 'manual');
});

test('atlas: reset clears lessons on other devices, keeps the streak, and lessons can be redone', () => {
  let d = completeLesson(emptyData(), 'peru', 3, DAY, at('2026-12-23T18:00:00Z'));
  d = saveTrivia(d, 8, DAY, at('2026-12-23T18:00:00Z'));
  const reset = merge(d, resetLessons(d, at('2026-12-24T18:00:00Z')));
  assert.deepEqual([readProgress(reset).done.size, readProgress(reset).best], [0, 0]);
  assert.ok(findEntry(reset, 'atlas', DAY));
  const again = completeLesson(reset, 'peru', 1, DAY, at('2026-12-24T19:00:00Z'));
  assert.ok(readProgress(again).done.has('peru'));
});

test('atlas: an article is linked once in a lesson, again in answers, and never inside glossary markup', () => {
  const text = 'The Boers met [[colony|Boers]] and Boers.';
  const lesson = withLinks({
    notice: 'Boersland', before: text, arrival: text, rule: '', resistance: '', independence: '', legacy: '',
    periods: [], culture: [], trivia: [{ why: 'Boers' }], quiz: []
  }, ['Boers|Boer people']);
  const link = '<a class="wiki" href="https://en.wikipedia.org/wiki/Boer_people" title="Wikipedia: Boer people" target="_blank" rel="noopener">Boers</a>';
  assert.equal(lesson.notice, 'Boersland');
  assert.equal(lesson.before, `The ${link} met [[colony|Boers]] and Boers.`);
  assert.equal(lesson.arrival, text);
  assert.equal(lesson.trivia[0].why, link);
});

test('atlas: is due from Dec 23 only', () => {
  const due = (day) => gamesDueOn(withDefaults(emptyData()), day).some((g) => g.id === 'atlas');
  assert.deepEqual([due('2026-12-22'), due(DAY)], [false, true]);
});

test('service worker: every precached file exists, because one missing file stops offline support', () => {
  const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  const shell = [...sw.split('];')[0].matchAll(/^ {2}'([^']+)',/gm)].map((m) => m[1]);
  assert.ok(shell.includes('atlas/app.js'));
  assert.deepEqual(shell.filter((f) => !existsSync(new URL(`../${f}`, import.meta.url))), []);
});
