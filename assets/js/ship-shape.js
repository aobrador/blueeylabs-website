// Draws the Shape Ship races on the website, and runs the demo race and the racer picker.
(function () {
  const S = window.Ship, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const brush = g => (k, x, y, w, h) => { g.fillStyle = k; g.fillRect(Math.round(x), Math.round(y), w, h); };
  const $ = id => document.getElementById(id);
  const paint = (c, s) => { const g = c.getContext('2d'); g.clearRect(0, 0, 16, 16); S.sprite(g, s, 0, 4); };
  document.querySelectorAll('canvas[data-s]').forEach(c => paint(c, c.dataset.s));
  document.querySelectorAll('[data-bit]').forEach(e => { e.outerHTML = S.bit(e.dataset.bit); });

  const CREWS = {
    friends: [['crab:red:captain', 0.16, 1], ['octo:purple:crown', 0.34], ['shark::shades', 0.24], ['turtle:green:straw', 0.08]],
    coach: [['penguin::beanie', 0.44], ['trex:orange:', 0.62], ['parrot:blue:bow', 0.3], ['turtle:gold:party', 0.16]]
  };
  // Clear day, with a darker top so white words stay easy to read
  const DAY = { ...S.THEMES.day, cloud: '#9cc4ea', sky: ['#1c558f', '#2f7fd0', '#7dbfee', '#b5e0f7'] };

  const scenes = [...document.querySelectorAll('canvas[data-race]')].map(cv => {
    const over = cv.parentElement.querySelector('.over');
    const s = { cv, g: cv.getContext('2d'), crew: CREWS[cv.dataset.race].map(([look, at, you]) => ({ look, at, to: at, you })), th: cv.dataset.race === 'coach' ? DAY : S.THEMES.sunset, won: -1, hop: -99, on: true };
    s.size = () => {
      const w = cv.clientWidth, px = w < 700 ? 2 : Math.max(3, Math.round(w / 480));
      // The words sit in the top band of sky, so that band grows to fit them
      const sky = Math.max(64, Math.ceil(over.offsetHeight / px) + (cv.dataset.tight ? (w < 700 ? 34 : 8) : 34));
      s.W = Math.ceil(w / px); s.SKY = sky; s.LANE = 20; s.H = sky + 6 + 20 * s.crew.length;
      cv.width = s.W; cv.height = s.H; cv.style.height = s.H * px + 'px';
      s.draw(tick);
    };
    s.draw = t => {
      const R = brush(s.g), end = s.W - 42;
      S.backdrop(s.g, R, s.W, s.H, s.SKY, s.LANE, t, calm, s.crew.length, 0, s.th);
      s.crew.forEach((r, i) => {
        r.at += calm ? r.to - r.at : Math.max(-0.012, Math.min(0.012, r.to - r.at));
        const x = Math.round(10 + r.at * (end - 10)), y = s.SKY + 1 + i * s.LANE + (calm ? 0 : Math.round(Math.sin(t / 7 + i * 2)));
        S.raft(R, x, y, r.you);
        if (r.you && s.won >= 0) S.victory(s.g, R, r.look, x, y, 'confetti', calm ? -1 : (t - s.won) % 48);
        else S.racer(s.g, R, r.look, x, y, r.you ? 'flip' : ['dance', 'spin'][i % 2], calm ? -1 : r.you ? t - s.hop : (t + i * 40) % 160);
        if (r.you && s.won < 0 && cv.dataset.demo) { const b = y - 12 + (calm ? 0 : (t >> 3) % 2), m = x + 7; R('#1b2340', m - 2, b - 1, 5, 4); R('#1b2340', m - 3, b + 2, 7, 2); R('#1b2340', m - 2, b + 4, 5, 1); R('#1b2340', m - 1, b + 5, 3, 1); R('#fff', m - 1, b, 3, 3); R('#fff', m - 2, b + 3, 5, 1); R('#fff', m - 1, b + 4, 3, 1); R('#fff', m, b + 5, 1, 1); }
      });
    };
    new IntersectionObserver(([e]) => { s.on = e.isIntersecting; }).observe(cv);
    return s;
  });
  let tick = 0;
  const sizeAll = () => scenes.forEach(s => s.size());
  sizeAll();
  let wide = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== wide) { wide = innerWidth; sizeAll(); } });
  if (document.fonts) document.fonts.ready.then(sizeAll);

  // Try it: every tap is a workout
  const btn = $('log'), say = $('said'), demo = scenes.find(s => s.cv.dataset.demo);
  if (btn && demo) {
    const NEED = 5, me = demo.crew.find(r => r.you), start = demo.crew.map(r => r.to), push = [[0, .1, .13, .06], [0, .12, .05, .2], [0, .04, .15, .1], [0, .15, .1, .05], [0, .03, .04, .08]];
    let n = 0;
    btn.addEventListener('click', () => {
      if (n === NEED) { n = 0; demo.won = -1; demo.crew.forEach((r, i) => { r.to = start[i]; }); btn.textContent = 'Log a workout'; say.textContent = 'You’re the crab. Log a workout and watch your raft move.'; if (calm) demo.draw(0); return; }
      demo.crew.forEach((r, i) => { r.to = r.you ? start[i] + (1 - start[i]) * (n + 1) / NEED : Math.min(0.9, r.to + push[n][i]); });
      n++; demo.hop = tick;
      const ahead = demo.crew.filter(r => r.to > me.to).length;
      say.textContent = n === NEED ? 'You made it to the ship! Now do it with your friends.' : `Workout ${n} of ${NEED}. ${ahead ? (ahead === 1 ? 'One friend is still ahead of you.' : ahead + ' friends are ahead of you.') : 'You’re in the lead!'}`;
      if (n === NEED) { demo.won = tick; btn.textContent = 'Race again'; }
      if (calm) demo.draw(0);
    });
  }

  // Links into the app. They carry an invite if this page was opened with one, and the outfit once someone picks one.
  const APP = 'https://shapeship.blueeylabs.com/', invite = new URLSearchParams(location.search).get('join');
  const send = o => {
    const q = new URLSearchParams();
    if (invite) q.set('join', invite.slice(0, 60));
    if (o) { q.set('look', [o.a, o.c, o.e].join(':')); if (o.r) q.set('raft', o.r); if (o.m) q.set('move', o.m); }
    const to = APP + (q.size ? '?' + q.toString().replace(/%3A/g, ':') : '');
    document.querySelectorAll('a[data-start]').forEach(a => { a.href = to; });
  };
  if (invite) send();

  // Try on a racer
  const stage = $('stage');
  let look = { a: 'octo', c: 'purple', e: 'crown', r: '', m: '' }, moved = 0, stageOn = false, drawStage = () => {};
  if (stage) {
    const g = stage.getContext('2d'), R = brush(g), word = () => [look.a, look.c, look.e].join(':');
    drawStage = t => {
      const low = stage.height < 90, sky = low ? 44 : 66, y = sky + 2 + (calm ? 0 : Math.round(Math.sin(t / 7)));
      S.backdrop(g, R, 150, stage.height, sky, 28, t, calm, 1);
      S.raft(R, 26, y, 1, look.r); S.racer(g, R, word(), 26, y, look.m, calm || !look.m ? -1 : (t - moved) % 48);
    };
    // Shorter on phones, where it stays on screen while you pick
    const phone = matchMedia('(max-width: 860px)'), fit = () => { stage.height = phone.matches ? 72 : 96; drawStage(tick); };
    phone.addEventListener('change', fit);
    const RAFTS = { flamingo: 'Flamingo', donut: 'Donut', shark: 'Shark', gold: 'Gold', liner: 'Cruise ship', pirate: 'Pirate', sled: 'Sled', swan: 'Swan', board: 'Surfboard' };
    const MOVES = { dance: 'Dance', spin: 'Spin', flip: 'Backflip', dive: 'Cannonball' };
    // Look packs open on their day in the app. These dates are copied from there.
    const OPENS = { hearts: [2027, 1, 1], swan: [2027, 1, 1], flower: [2027, 2, 1], board: [2027, 2, 1] };
    const later = k => { const d = OPENS[k] && new Date(...OPENS[k]); return d > new Date() ? d.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }) : ''; };
    const put = (box, list, key, make) => list.forEach(([id, name, plus]) => {
      const b = document.createElement('button'); b.type = 'button'; b.dataset.v = id; b.className = plus ? 'plus' : '';
      b.setAttribute('aria-label', name + (plus ? ', comes with Crew+' : '') + (later(id) ? ', opens ' + later(id) : '')); b.title = name;
      make(b, id); b.addEventListener('click', () => { look[key] = id; if (key === 'a') look.c = S.ART[id].own; if (key === 'm') moved = tick; sync(); send(look); }); $(box).append(b);
    });
    const tile = b => { const c = document.createElement('canvas'); c.width = c.height = 16; b.append(c); return c; };
    put('pick-a', Object.entries(S.ART).map(([k, v]) => [k, v.n, v.plus]), 'a', (b, id) => paint(tile(b), id + '::'));
    put('pick-c', Object.keys(S.COLORS).map(k => [k, k[0].toUpperCase() + k.slice(1)]), 'c', (b, id) => b.style.setProperty('--c', S.COLORS[id]));
    put('pick-e', [['', 'Nothing'], ...Object.entries(S.EXTRAS).map(([k, v]) => [k, v.n, v.plus])], 'e', (b, id) => { b.dataset.hat = id; tile(b); });
    put('pick-r', [['', 'Classic'], ...Object.entries(RAFTS).map(([k, v]) => [k, v, 1])], 'r', (b, id) => {
      const c = document.createElement('canvas'); c.width = 36; c.height = 20; b.append(c); S.raft(brush(c.getContext('2d')), 9, 1, 0, id);
    });
    put('pick-m', [['', 'Stay still'], ...Object.entries(MOVES).map(([k, v]) => [k, v, 1])], 'm', (b, id) => { b.textContent = MOVES[id] || 'Stay still'; });
    const sync = () => {
      for (const [box, k] of [['pick-a', 'a'], ['pick-c', 'c'], ['pick-e', 'e'], ['pick-r', 'r'], ['pick-m', 'm']]) $(box).querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === look[k]));
      $('pick-e').querySelectorAll('button').forEach(b => paint(b.firstChild, [look.a, look.c, b.dataset.hat].join(':')));
      const plus = [S.ART[look.a], S.EXTRAS[look.e]].filter(x => x && x.plus).map(x => x.n);
      if (look.r) plus.push(RAFTS[look.r] + ' raft'); if (look.m) plus.push(MOVES[look.m]);
      const wait = [look.e, look.r].filter(later);
      $('worn').textContent = !plus.length ? 'This whole look is free.' : wait.length ? `${S.EXTRAS[wait[0]] ? S.EXTRAS[wait[0]].n : RAFTS[wait[0]] + ' raft'} opens ${later(wait[0])} with Crew+.` : plus.length > 2 ? 'This look comes with Crew+.' : `${plus.join(' and ')} ${plus.length > 1 ? 'come' : 'comes'} with Crew+.`;
      $('plussign').hidden = !plus.length;
      drawStage(tick);
    };
    new IntersectionObserver(([e]) => { stageOn = e.isIntersecting; }).observe(stage);
    // Only things people can wear today
    const any = list => { const open = list.filter(k => !later(k)); return open[Math.floor(Math.random() * open.length)]; };
    $('surprise').addEventListener('click', () => {
      const was = look.a; do look.a = any(Object.keys(S.ART)); while (look.a === was);
      look.c = any(Object.keys(S.COLORS)); look.e = any(Object.keys(S.EXTRAS)); look.r = any(['', ...Object.keys(RAFTS)]); look.m = any(Object.keys(MOVES)); moved = tick; sync(); send(look);
    });
    fit(); sync();
  }

  // Coach page: cheer on a client
  document.querySelectorAll('[data-send]').forEach(b => b.addEventListener('click', () => {
    b.closest('div').querySelector('span').textContent = b.dataset.send; b.textContent = 'Sent'; b.classList.add('done'); b.disabled = true;
  }));

  if (!calm) setInterval(() => { if (document.hidden) return; tick++; scenes.forEach(s => s.on && s.draw(tick)); if (stageOn) drawStage(tick); }, 70);
})();
