import { today } from '../js/dates.js';
import { LS_DATA, loadData, saveData } from '../js/local.js';
import { gameStats } from '../js/stats.js';
import { GAME_ID, completeLesson, lessonsOn, markDay, readProgress, resetLessons, saveTrivia } from './progress.js';
import { createSync } from './sync.js';
import { withLinks } from './wiki.js';

(() => {
  const $ = id => document.getElementById(id);
  const panel = $('panel');
  const TRIVIA_ROUND = 10;
  const REVIEW_ROUND = 5;
  const MIN_LESSONS_FOR_REVIEW = 3;
  const STEPS = ['Beginnings', 'Rulers', 'Resistance', 'Legacy', 'Quiz'];

  const lessons = ATLAS.countries.map(c => withLinks(c, ATLAS.links[c.id]));
  const byId = new Map(lessons.map(c => [c.id, c]));
  const stacked = matchMedia('(max-width: 900px)');

  // ---------- progress ----------

  let data = loadData();
  let progress = readProgress(data);
  let shownDay = today();
  let syncStatus = 'off';

  const SYNC_LABELS = {
    off: ['Not syncing: connect', 'Progress is saved on this device only. Opens the tracker settings.'],
    syncing: ['Syncing…', ''],
    ok: ['Synced', 'Your progress is saved for all your devices. Click to check again.'],
    offline: ['Offline', 'Progress is saved on this device and will sync later.'],
    error: ['Sync problem', '']
  };

  const sync = createSync({
    onStatus(status, message) {
      syncStatus = status;
      const [text, title] = SYNC_LABELS[status];
      $('sync').textContent = text;
      $('sync').title = message || title;
      $('sync').classList.toggle('problem', status === 'error');
    },
    onData: adopt
  });

  function commit(change) {
    data = saveData(change(loadData()));
    refreshProgress();
    sync();
  }

  // Takes in changes from another device or tab without disturbing an open lesson or quiz.
  function adopt(next) {
    const changed = JSON.stringify(next) !== JSON.stringify(data);
    data = next;
    refreshProgress();
    if ((changed || shownDay !== today()) && /^(#\/?)?$/.test(location.hash)) renderRoute();
  }

  const isDone = c => progress.done.has(c.id);
  const doneLessons = () => lessons.filter(isDone);
  const nextLesson = after => {
    const start = after ? lessons.indexOf(after) + 1 : 0;
    return [...lessons.slice(start), ...lessons.slice(0, start)].find(c => !isDone(c));
  };

  function refreshProgress() {
    progress = readProgress(data);
    const n = doneLessons().length;
    $('tally').textContent = `${n} of ${lessons.length} lessons done`;
    AtlasMap.setDone(doneLessons().map(c => c.id));
  }

  // ---------- helpers ----------

  const rich = text => text.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,
    (_, term, label) => `<button type="button" class="term" data-term="${term}">${label || term}</button>`);
  const years = p => `${p.f}–${p.t >= AtlasMap.PRESENT ? 'present' : p.t}`;
  const colorOf = p => (p.p ? ATLAS.powers[p.p].color : AtlasMap.PAPER);
  const swatch = color => `<i class="swatch" style="background:${color}"></i>`;
  const powersOf = c => [...new Set(c.periods.map(p => p.p).filter(Boolean))];

  function shuffle(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function questionEl(item, onAnswer) {
    const el = document.createElement('div');
    el.className = 'question';
    el.setAttribute('role', 'group');
    el.setAttribute('aria-label', item.q);
    el.innerHTML = `<p class="q">${item.q}</p><div class="options"></div><p class="why" role="status"></p>`;
    const buttons = shuffle(item.o).map(option => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = option;
      b.addEventListener('click', () => {
        if (el.dataset.answered) return;
        const right = option === item.o[0];
        el.dataset.answered = right ? 'right' : 'wrong';
        buttons.forEach(x => {
          x.setAttribute('aria-disabled', 'true');
          if (x.textContent === item.o[0]) x.classList.add('right');
        });
        if (!right) b.classList.add('wrong');
        el.querySelector('.why').innerHTML =
          `<strong>${right ? 'Correct.' : `Not quite. The answer is: ${item.o[0]}.`}</strong> ${item.why}`;
        onAnswer?.(right);
      });
      return b;
    });
    el.querySelector('.options').append(...buttons);
    return el;
  }

  // ---------- lesson list ----------

  function todayCard(next) {
    const { doneToday, current } = gameStats(data, GAME_ID, today());
    const learned = lessonsOn(data, today()).map(id => byId.get(id)).filter(Boolean).map(c => c.name);
    const streak = current ? `<p class="count">${current}-day streak${doneToday ? '' : ' so far'}</p>` : '';
    const review = label => doneLessons().length < MIN_LESSONS_FOR_REVIEW ? ''
      : `<a class="action ${next ? 'second' : ''}" href="#/review">${label}</a>`;

    if (doneToday) return `
      <h1 tabindex="-1">Today is done</h1>
      <p class="lede">${learned.length ? `You finished ${new Intl.ListFormat('en').format(learned)}.` : 'Come back tomorrow, or carry on now.'}</p>
      ${streak}
      <div class="buttons">
        ${next ? `<a class="action" href="#/${next.id}">Keep going with ${next.name}</a>` : ''}
        ${review('Quick review')}
      </div>`;
    if (!next) return `
      <h1 tabindex="-1">Today’s review</h1>
      <p class="lede">You have finished all ${lessons.length} lessons. ${REVIEW_ROUND} questions a day will keep them fresh.</p>
      ${streak}
      <div class="buttons">${review('Start the review')}</div>`;
    return `
      <h1 tabindex="-1">Today’s country: ${next.name}</h1>
      <p class="lede">${next.tagline}</p>
      ${streak}
      <div class="buttons">
        <a class="action" href="#/${next.id}">Start today’s lesson</a>
        ${review('Quick review')}
      </div>`;
  }

  function renderRoute() {
    shownDay = today();
    const next = nextLesson();
    const started = doneLessons().length > 0;
    panel.innerHTML = `
      ${todayCard(next)}
      <p>One lesson a day is the goal, and you can do as many as you like. Follow the order below, or click any colored country on the map.</p>
      ${ATLAS.levels.map(level => {
        const items = lessons.filter(c => c.level === level.n);
        return `
        <section class="level" style="--level:${AtlasMap.LEVEL_COLORS[level.n]}">
          <h2>${level.title}</h2>
          <p class="count">Level ${level.n}, ${items.filter(isDone).length} of ${items.length} done</p>
          <p>${level.blurb}</p>
          <ol>${items.map(c => `
            <li class="${isDone(c) ? 'done' : ''} ${c === next ? 'next' : ''}">
              <a href="#/${c.id}">
                <span class="name">${c.name}${c.subtitle ? ` <small>${c.subtitle}</small>` : ''}</span>
                <span class="rulers">${powersOf(c).map(p => ATLAS.powers[p].name).join(', ')}</span>
                ${isDone(c) ? '<span class="mark">Done</span>' : c === next ? '<span class="mark">Next</span>' : ''}
              </a>
            </li>`).join('')}
          </ol>
        </section>`;
      }).join('')}
      ${started ? '<button type="button" class="quiet" id="clear">Clear my progress</button>' : ''}`;
    $('clear')?.addEventListener('click', () => {
      if (!confirm('Clear all finished lessons and your best trivia score on every device? Your daily streak stays.')) return;
      commit(resetLessons);
      renderRoute();
    });
    AtlasMap.select(null);
    AtlasMap.reset();
  }

  // ---------- lesson ----------

  function timelineBars(c) {
    const from = Math.min(...c.periods.map(p => p.f));
    const to = Math.max(...c.periods.map(p => Math.min(p.t, 2000)));
    const lanes = [];
    const bars = c.periods.map(p => {
      let lane = lanes.findIndex(end => end <= p.f);
      if (lane < 0) lane = lanes.length;
      lanes[lane] = p.t;
      const pct = y => ((Math.min(y, 2000) - from) / (to - from)) * 100;
      return `<i style="left:${pct(p.f)}%;width:${pct(p.t) - pct(p.f)}%;top:${lane * 16}px;background:${colorOf(p)}"></i>`;
    });
    return `<div class="bars" aria-hidden="true" style="height:${lanes.length * 16}px">${bars.join('')}</div>
      <div class="bar-ends" aria-hidden="true"><span>${from}</span><span>${to}</span></div>`;
  }

  const stepBody = {
    1: c => `
      <p class="notice"><strong>What to look for.</strong> ${c.notice}</p>
      <h2>Before colonization</h2><p>${rich(c.before)}</p>
      <h2>How it began</h2><p>${rich(c.arrival)}</p>`,
    2: c => `
      <h2>Who ruled, and when</h2>
      <p class="hint">Choose a period to see that year on the map.</p>
      ${timelineBars(c)}
      <ol class="periods">${c.periods.map(p => `
        <li><button type="button" data-year="${p.f}">
          ${swatch(colorOf(p))}
          <span class="when">${years(p)}</span>
          <span class="who">${p.label}${p.p ? ` <small>${ATLAS.powers[p.p].name}${p.partial ? ', part of the territory' : ''}</small>` : ''}</span>
        </button><p class="what">${p.n}</p></li>`).join('')}</ol>
      <h2>Life under colonial rule</h2><p>${rich(c.rule)}</p>`,
    3: c => `
      <h2>Resistance</h2><p>${rich(c.resistance)}</p>
      <h2>The road to independence</h2><p>${rich(c.independence)}</p>`,
    4: c => `
      <h2>What it left behind</h2><p>${rich(c.legacy)}</p>
      <h2>Culture born of contact</h2>
      <p class="hint">People living under colonial rule, or in its aftermath, made these. They were acts of creativity, not gifts from an empire.</p>
      <dl class="culture">${c.culture.map(x => `<dt>${x.name}</dt><dd>${rich(x.text)}</dd>`).join('')}</dl>
      <h2>Guess the fact</h2><div id="facts"></div>`,
    5: c => `
      <h2>Check what you learned</h2>
      <p class="hint">Answer all three to complete the lesson. Your score does not hold you back.</p>
      <div id="quiz"></div><div id="result" role="status"></div>
      <h2>Sources and further reading</h2>
      <ul class="sources">${c.sources.map(s => `<li>${s.u ? `<a href="${s.u}" target="_blank" rel="noopener">${s.t}</a>` : s.t}</li>`).join('')}</ul>`
  };

  function renderLesson(c, step) {
    const inLevel = lessons.filter(x => x.level === c.level);
    panel.innerHTML = `
      <a class="back" href="#/">All lessons</a>
      <h1 tabindex="-1">${c.name}${c.subtitle ? ` <small>${c.subtitle}</small>` : ''}</h1>
      <p class="lede">${c.tagline}</p>
      <p class="count">Level ${c.level}, lesson ${inLevel.indexOf(c) + 1} of ${inLevel.length}</p>
      <nav class="steps" aria-label="Parts of this lesson"><ol>${STEPS.map((name, i) => `
        <li><a href="#/${c.id}/${i + 1}" ${i + 1 === step ? 'aria-current="step"' : ''}>${name}</a></li>`).join('')}</ol></nav>
      <div class="body">${stepBody[step](c)}</div>
      <div class="pager">
        ${step > 1 ? `<a href="#/${c.id}/${step - 1}">Back</a>` : '<span></span>'}
        ${step < STEPS.length ? `<a class="action" href="#/${c.id}/${step + 1}">Next: ${STEPS[step]}</a>` : ''}
      </div>`;

    panel.querySelectorAll('[data-year]').forEach(b => b.addEventListener('click', () => {
      setMode('years');
      setYear(Number(b.dataset.year));
      AtlasMap.focus(c.id);
      if (stacked.matches) $('map-frame').scrollIntoView({ block: 'start' });
    }));
    if (step === 4) $('facts').append(...c.trivia.map(t => questionEl(t)));
    if (step === 5) {
      let answered = 0, score = 0;
      $('quiz').append(...c.quiz.map(q => questionEl(q, right => {
        answered++;
        score += right ? 1 : 0;
        if (answered === c.quiz.length) finish(c, score);
      })));
    }
  }

  function finish(c, score) {
    const firstToday = !gameStats(data, GAME_ID, today()).doneToday;
    commit(d => completeLesson(d, c.id, score));
    const next = nextLesson(c);
    $('result').innerHTML = `
      <p class="finished">Lesson complete. You got ${score} of ${c.quiz.length}.${firstToday ? ' That’s today done.' : ''}</p>
      ${next
        ? `<div class="buttons"><a class="action" href="#/${next.id}">Keep going with ${next.name}</a>
           <a class="action second" href="../">Back to Dailies</a></div>`
        : '<p>That was the last one. Test yourself with <a href="#/trivia">trivia</a>.</p>'}`;
  }

  // ---------- trivia ----------

  function renderTrivia() {
    const canReview = doneLessons().length >= MIN_LESSONS_FOR_REVIEW;
    panel.innerHTML = `
      <h1 tabindex="-1">Trivia</h1>
      <p class="lede">Food, music, words, and strange turns of history that came out of colonial contact.</p>
      ${progress.best ? `<p class="count">Best full round: ${progress.best} of ${TRIVIA_ROUND}</p>` : ''}
      <div class="choices">
        <button type="button" class="action" data-pool="all">Play ${TRIVIA_ROUND} questions</button>
        <button type="button" class="action second" data-pool="done" ${canReview ? '' : 'disabled'}>Only lessons I have finished</button>
      </div>
      ${canReview ? '' : `<p class="hint">Finish ${MIN_LESSONS_FOR_REVIEW} lessons to unlock the second option.</p>`}`;
    AtlasMap.select(null);
    AtlasMap.reset();
    panel.querySelectorAll('[data-pool]').forEach(b => b.addEventListener('click', () =>
      playTrivia(b.dataset.pool === 'done' ? doneLessons() : lessons)));
  }

  function playTrivia(pool) {
    const items = shuffle(pool.flatMap(c => c.trivia.map(item => ({ c, item })))).slice(0, TRIVIA_ROUND);
    playRound(items, {
      again: () => playTrivia(pool),
      onEnd(score) {
        if (items.length === TRIVIA_ROUND && score > progress.best) commit(d => saveTrivia(d, score));
      }
    });
  }

  function renderReview() {
    if (doneLessons().length < MIN_LESSONS_FOR_REVIEW) {
      panel.innerHTML = `<h1 tabindex="-1">Quick review</h1>
        <p>Finish ${MIN_LESSONS_FOR_REVIEW} lessons first. <a href="#/">Back to the lessons</a></p>`;
      return;
    }
    const items = shuffle(doneLessons()).slice(0, REVIEW_ROUND).map(c => ({ c, item: shuffle(c.quiz)[0] }));
    playRound(items, {
      nameCountry: true,
      again: renderReview,
      // While lessons remain, the daily goal is a lesson. After that, a review counts.
      onEnd() { if (!nextLesson()) commit(d => markDay(d)); }
    });
  }

  function playRound(items, { nameCountry = false, again, onEnd }) {
    let i = 0, score = 0;

    const ask = () => {
      const { c, item } = items[i];
      AtlasMap.select(null);
      AtlasMap.reset();
      panel.innerHTML = `
        <h1 tabindex="-1">Question ${i + 1} of ${items.length}</h1>
        ${nameCountry ? `<p class="lede">${c.name}</p>` : ''}
        <p class="count">Score: ${score}</p>
        <div id="slot"></div><div class="pager" id="after"></div>`;
      $('slot').append(questionEl(item, right => {
        score += right ? 1 : 0;
        panel.querySelector('.count').textContent = `Score: ${score}`;
        AtlasMap.select(c.id);
        const last = i === items.length - 1;
        $('after').innerHTML = `<a href="#/${c.id}">Leave and read about ${c.name}</a>
          <button type="button" class="action">${last ? 'See my score' : 'Next question'}</button>`;
        $('after').querySelector('button').addEventListener('click', () => { i++; last ? end() : ask(); });
      }));
      showTop();
    };

    const end = () => {
      onEnd(score);
      panel.innerHTML = `
        <h1 tabindex="-1">You got ${score} of ${items.length}</h1>
        <p class="lede">These questions covered:</p>
        <ul class="covered">${[...new Set(items.map(x => x.c))].map(c => `<li><a href="#/${c.id}">${c.name}</a></li>`).join('')}</ul>
        <div class="buttons">
          <button type="button" class="action">Play again</button>
          <a class="action second" href="#/">Back to lessons</a>
        </div>`;
      panel.querySelector('button').addEventListener('click', again);
      AtlasMap.select(null);
      AtlasMap.reset();
      showTop();
    };

    ask();
  }

  // ---------- glossary ----------

  function renderGlossary() {
    const terms = Object.entries(ATLAS.glossary).sort(([a], [b]) => a.localeCompare(b, 'en', { sensitivity: 'base' }));
    panel.innerHTML = `
      <h1 tabindex="-1">Glossary</h1>
      <p class="lede">These words are underlined with dots in the lessons. Click one there to see its meaning.</p>
      <dl class="glossary">${terms.map(([t, d]) => `<dt>${t[0].toUpperCase() + t.slice(1)}</dt><dd>${d}</dd>`).join('')}</dl>`;
    AtlasMap.select(null);
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('.term');
    if (!button) return;
    const pop = $('term-pop');
    pop.innerHTML = `<strong>${button.dataset.term}</strong><p>${ATLAS.glossary[button.dataset.term]}</p>`;
    pop.showPopover();
    const at = button.getBoundingClientRect();
    const below = at.bottom + 8 + pop.offsetHeight < innerHeight;
    pop.style.left = `${Math.max(12, Math.min(at.left, innerWidth - pop.offsetWidth - 12))}px`;
    pop.style.top = `${below ? at.bottom + 8 : Math.max(12, at.top - pop.offsetHeight - 8)}px`;
  });
  panel.addEventListener('scroll', () => $('term-pop').hidePopover());

  // ---------- map controls ----------

  const yearInput = $('year');
  let mode = 'lessons', timer = null;

  function setMode(m) {
    mode = m;
    document.querySelector(`input[name="mode"][value="${m}"]`).checked = true;
    $('year-controls').hidden = m !== 'years';
    if (m !== 'years') stop();
    AtlasMap.setMode(m);
    renderLegend();
  }

  function setYear(y) {
    yearInput.value = y;
    $('year-out').textContent = y;
    AtlasMap.setYear(y);
    renderLegend();
  }

  function renderLegend() {
    if (mode === 'lessons') {
      $('legend').innerHTML = ATLAS.levels.map(l =>
        `<li>${swatch(AtlasMap.LEVEL_COLORS[l.n])}Level ${l.n}: ${l.title}</li>`).join('');
      $('map-note').textContent = 'Click a colored country to open its lesson. Borders are modern.';
      return;
    }
    const y = Number(yearInput.value);
    const held = new Set();
    let count = 0;
    lessons.forEach(c => {
      const powers = new Set(AtlasMap.periodsAt(c, y).map(p => p.p).filter(Boolean));
      if (powers.size) count++;
      powers.forEach(p => held.add(p));
    });
    // Every power stays listed so the legend keeps its height and the map does not jump during playback.
    $('legend').innerHTML = Object.entries(ATLAS.powers)
      .map(([key, p]) => `<li class="${held.has(key) ? '' : 'inactive'}">${swatch(p.color)}${p.name}</li>`).join('');
    $('map-note').textContent =
      `In ${y}, outside powers held all or part of ${count} of these ${lessons.length} countries. Stripes mean shared or partial control. Borders are modern.`;
  }

  function stop() {
    clearInterval(timer);
    timer = null;
    $('play').textContent = 'Play';
  }

  $('play').addEventListener('click', () => {
    if (timer) return stop();
    if (Number(yearInput.value) >= Number(yearInput.max)) setYear(Number(yearInput.min));
    $('play').textContent = 'Pause';
    timer = setInterval(() => {
      const y = Math.min(Number(yearInput.value) + 2, Number(yearInput.max));
      setYear(y);
      if (y === Number(yearInput.max)) stop();
    }, 90);
  });
  yearInput.addEventListener('input', () => { stop(); setYear(Number(yearInput.value)); });
  document.querySelectorAll('input[name="mode"]').forEach(r =>
    r.addEventListener('change', () => setMode(r.value)));

  // ---------- routing ----------

  function showTop() {
    panel.scrollTop = 0;
    panel.querySelector('h1').focus({ preventScroll: true });
    if (stacked.matches) panel.scrollIntoView();
  }

  let currentLesson = null;

  function route(initial) {
    if ($('term-pop').matches(':popover-open')) $('term-pop').hidePopover();
    if (location.hash === '#panel') return panel.focus();
    const [, page = '', part] = location.hash.split('/');
    const lesson = byId.get(page);
    if (lesson) {
      renderLesson(lesson, Math.min(STEPS.length, Math.max(1, parseInt(part, 10) || 1)));
      if (lesson !== currentLesson) AtlasMap.select(lesson.id);
    } else if (page === 'trivia') renderTrivia();
    else if (page === 'review') renderReview();
    else if (page === 'glossary') renderGlossary();
    else renderRoute();
    currentLesson = lesson || null;

    const section = page === 'trivia' || page === 'glossary' ? page : 'route';
    document.querySelectorAll('[data-nav]').forEach(a => {
      if (a.dataset.nav === section) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    const title = { trivia: 'Trivia', review: 'Quick review', glossary: 'Glossary' }[page] || lesson?.name;
    document.title = title ? `${title} | The Atlas of Empires` : 'The Atlas of Empires';
    // On a phone the map sits above the lessons, so go straight to them.
    if (!initial || stacked.matches) showTop();
  }

  $('sync').addEventListener('click', () => {
    if (syncStatus === 'off') location.href = '../#settings';
    else sync();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    adopt(loadData());
    sync();
  });
  addEventListener('online', sync);
  addEventListener('storage', event => { if (event.key === LS_DATA) adopt(loadData()); });
  addEventListener('hashchange', () => route(false));
  setYear(Number(yearInput.value));
  setMode('lessons');
  refreshProgress();
  history.scrollRestoration = 'manual';
  route(true);
  sync();
})();
