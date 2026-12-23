// Atlas progress lives in the tracker's data as ordinary entries, so it syncs with no format change:
//   atlas          the daily item, one entry per day
//   atlas:<id>     one entry per finished lesson, kept separate so lessons finished on two devices
//                  on the same day never overwrite each other
//   atlas-trivia   best full trivia round
import { today } from '../js/dates.js';
import { findEntry, liveEntries, removeEntry, setEntry } from '../js/model.js';

export const GAME_ID = 'atlas';
const LESSON_PREFIX = 'atlas:';
const TRIVIA_ID = 'atlas-trivia';

const isLesson = (e) => e.gameId.startsWith(LESSON_PREFIX);
const lessonId = (e) => e.gameId.slice(LESSON_PREFIX.length);

export function readProgress(data) {
  const done = new Set();
  let best = 0;
  for (const e of liveEntries(data)) {
    if (isLesson(e)) done.add(lessonId(e));
    else if (e.gameId === TRIVIA_ID) best = Math.max(best, e.score ?? 0);
  }
  return { done, best };
}

export const lessonsOn = (data, day) => liveEntries(data).filter((e) => isLesson(e) && e.day === day).map(lessonId);

function recordBest(data, gameId, day, score, now) {
  const existing = findEntry(data, gameId, day);
  return existing && existing.score >= score ? data : setEntry(data, { gameId, day, score, source: 'auto' }, now);
}

export function markDay(data, day = today(), now = new Date()) {
  return findEntry(data, GAME_ID, day) ? data : setEntry(data, { gameId: GAME_ID, day, source: 'auto' }, now);
}

export const completeLesson = (data, id, score, day = today(), now = new Date()) =>
  markDay(recordBest(data, LESSON_PREFIX + id, day, score, now), day, now);

export const saveTrivia = (data, score, day = today(), now = new Date()) => recordBest(data, TRIVIA_ID, day, score, now);

// Daily entries stay, so starting the lessons over does not erase the streak.
export const resetLessons = (data, now = new Date()) =>
  liveEntries(data)
    .filter((e) => isLesson(e) || e.gameId === TRIVIA_ID)
    .reduce((d, e) => removeEntry(d, e.gameId, e.day, now), data);
