const escapeRegExp = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function splitLink(entry) {
  const [phrase, article = phrase] = entry.split('|');
  return [phrase, article];
}

function anchor(phrase, article) {
  const url = `https://en.wikipedia.org/wiki/${encodeURIComponent(article.replaceAll(' ', '_'))}`;
  return `<a class="wiki" href="${url}" title="Wikipedia: ${article}" target="_blank" rel="noopener">${phrase}</a>`;
}

export function withLinks(lesson, entries = []) {
  const articles = new Map(entries.map(splitLink));
  const phrases = [...articles.keys()].sort((a, b) => b.length - a.length).map(escapeRegExp).join('|');
  // Matching [[glossary]] markup first keeps links out of it.
  const pattern = new RegExp(`\\[\\[.*?\\]\\]|(?<![\\p{L}\\d])(?:${phrases})(?![\\p{L}\\d])`, 'gu');

  const link = (text, seen) => text.replace(pattern, found => {
    const article = articles.get(found);
    if (!article || seen.has(article)) return found;
    seen.add(article);
    return anchor(found, article);
  });

  const seenInLesson = new Set();
  const prose = text => link(text, seenInLesson);
  // Answers also appear outside the lesson, in trivia and reviews, so each one gets its own links.
  const answers = list => list.map(q => ({ ...q, why: link(q.why, new Set()) }));

  // Keep these in reading order: an article is linked only where it first comes up.
  return {
    ...lesson,
    notice: prose(lesson.notice),
    before: prose(lesson.before),
    arrival: prose(lesson.arrival),
    periods: lesson.periods.map(p => ({ ...p, n: prose(p.n) })),
    rule: prose(lesson.rule),
    resistance: prose(lesson.resistance),
    independence: prose(lesson.independence),
    legacy: prose(lesson.legacy),
    culture: lesson.culture.map(x => ({ name: prose(x.name), text: prose(x.text) })),
    trivia: answers(lesson.trivia),
    quiz: answers(lesson.quiz)
  };
}
