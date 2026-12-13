/* 만에 하나 — 게임 진행 */
(function () {
  'use strict';

  const SETS = window.MANEHANA_SETS;
  const ART = window.MANEHANA_ART;
  const ROUND_MS = 30000;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const TIERS = {
    c: { name: '흔한 답', score: 10, emoji: '🌿', short: '슬라임', defeat: '가시덤불 슬라임을 베었어요' },
    x: { name: '잔꾀', score: 15, emoji: '🦊', short: '작은 여우', defeat: '포도원의 작은 여우를 쫓아냈어요' },
    s: { name: '든든한 답', score: 30, emoji: '🐗', short: '멧돼지', defeat: '숲의 멧돼지를 물리쳤어요' },
    r: { name: '희귀한 답', score: 60, emoji: '🦁', short: '우는 사자', defeat: '우는 사자를 쓰러뜨렸어요' },
    d: { name: '깊은 답', score: 85, emoji: '🧌', short: '골리앗', defeat: '거인 골리앗을 무너뜨렸어요' },
    l: { name: '만에 하나', score: 100, emoji: '🐉', short: '붉은 용', defeat: '붉은 용을 무찔렀어요!' },
  };
  const ORDER = ['c', 'x', 's', 'r', 'd', 'l'];
  const RANK = { c: 0, x: 1, s: 2, r: 3, d: 4, l: 5 };
  const PETALS = { c: ['#6cc25b', '#b6eb9f', '#ff8fb1'], x: ['#f08a3c', '#ffd1a1', '#7b4fb3'], s: ['#4fa9da', '#bfe6ff', '#ffffff'], r: ['#e2504a', '#ffd1a1', '#f2c14e'], d: ['#8f63f2', '#d9c8ff', '#f2c14e'], l: ['#f5b800', '#fff3c4', '#ff6f9c', '#ffffff'] };
  const BANDS = [
    { min: 641, emoji: '🐉', title: '만에 하나', verdict: '용을 무찌른 전설의 기사! “사울이 죽인 자는 천천이요 다윗은 만만이로다” (삼상 18:7)' },
    { min: 501, emoji: '🧌', title: '거인 정복자', verdict: '골리앗도 당신 앞에서는 쓰러졌어요.' },
    { min: 361, emoji: '🦁', title: '사자 사냥꾼', verdict: '다윗처럼 사자와 곰을 이겨냈어요. (삼상 17:36)' },
    { min: 211, emoji: '🛡️', title: '포도원 파수꾼', verdict: '작은 여우들로부터 포도원을 지켜냈어요.' },
    { min: 0, emoji: '🌱', title: '견습 기사', verdict: '정원에 아직 가시덤불이 무성해요. 한 번 더 도전해 봐요!' },
  ];

  // ---------- 답 판정 ----------
  const PUNCT = /[\s.,·・‧'"“”‘’`\-_()[\]{}!?~:;/\\]/g;
  const norm = (s) => s.normalize('NFC').toLowerCase().replace(PUNCT, '');

  function jamo(s) {
    let out = '';
    for (const ch of s) {
      const c = ch.charCodeAt(0);
      if (c >= 0xac00 && c <= 0xd7a3) {
        const i = c - 0xac00;
        out += String.fromCharCode(0x1100 + Math.floor(i / 588), 0x1161 + Math.floor((i % 588) / 28));
        if (i % 28) out += String.fromCharCode(0x11a7 + (i % 28));
      } else out += ch;
    }
    return out;
  }

  function lev(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      let rowMin = i;
      for (let j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (cur[j] < rowMin) rowMin = cur[j];
      }
      if (rowMin > max) return max + 1;
      prev = cur;
    }
    return prev[b.length];
  }

  const indexCache = new Map();
  function indexFor(q) {
    if (indexCache.has(q.id)) return indexCache.get(q.id);
    const sfx = (q.sfx || []).map(norm);
    const entries = [], exact = new Map(), jam = new Map();
    for (const t of ORDER) {
      if (!q[t]) continue;
      for (const raw of q[t].split('|')) {
        const parts = raw.split('/').map((p) => p.trim()).filter(Boolean);
        if (!parts.length) continue;
        const name = parts.find((p) => !p.startsWith('~')) || parts[0].slice(1);
        const e = { name, tier: t, kws: [] };
        for (const p of parts) {
          if (p.startsWith('~')) { e.kws.push(norm(p.slice(1))); continue; }
          const a = norm(p);
          const vs = [a];
          for (const s of sfx) if (a.endsWith(s) && a.length > s.length) vs.push(a.slice(0, -s.length));
          for (const v of vs) if (!exact.has(v)) { exact.set(v, e); jam.set(v, jamo(v)); }
        }
        entries.push(e);
      }
    }
    const nope = new Map(Object.entries(q.nope || {}).map(([k, v]) => [norm(k), v]));
    const idx = { entries, exact, jam, sfx, nope };
    indexCache.set(q.id, idx);
    return idx;
  }

  function judge(q, raw) {
    const n = norm(raw);
    if (!n) return { kind: 'empty' };
    const idx = indexFor(q);
    if (idx.nope.has(n)) return { kind: 'nope', msg: idx.nope.get(n) };
    const cands = [n];
    for (const s of idx.sfx) if (n.endsWith(s) && n.length > s.length) cands.push(n.slice(0, -s.length));
    for (const c of cands) { const e = idx.exact.get(c); if (e) return { kind: 'hit', entry: e, how: 'exact' }; }
    let best = null;
    for (const e of idx.entries) for (const k of e.kws) {
      if (k && n.includes(k) && (!best || k.length > best.k.length || (k.length === best.k.length && RANK[e.tier] > RANK[best.e.tier]))) best = { e, k };
    }
    if (best) return { kind: 'hit', entry: best.e, how: 'keyword' };
    const nj = jamo(n);
    const tol = nj.length >= 11 ? 2 : nj.length >= 6 ? 1 : 0;
    if (tol) {
      let bestD = tol + 1, hits = new Set();
      for (const [alias, e] of idx.exact) {
        const d = lev(nj, idx.jam.get(alias), tol);
        if (d < bestD) { bestD = d; hits = new Set([e]); } else if (d === bestD) hits.add(e);
      }
      if (bestD <= tol) return hits.size === 1 ? { kind: 'hit', entry: [...hits][0], how: 'fuzzy' } : { kind: 'spell' };
    }
    return { kind: 'miss' };
  }

  function allEntries(q) { return indexFor(q).entries; }

  // ---------- 도우미 ----------
  const $ = (id) => document.getElementById(id);
  const wait = (ms) => new Promise((r) => setTimeout(r, RM ? Math.min(ms, 120) : ms));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function anim(elm, frames, ms, easing) {
    if (RM) ms = Math.min(ms, 120);
    return elm.animate(frames, { duration: ms, easing: easing || 'ease', fill: 'forwards' }).finished.catch(() => {});
  }
  const chip = (t) => t ? `<span class="chip t-${t}">${TIERS[t].emoji} ${TIERS[t].name}</span>` : `<span class="chip t-m">🥀 놓침</span>`;

  const el = {
    world: $('world'), garden: $('garden'), motes: $('motes'),
    intro: $('intro'), play: $('play'), results: $('results'),
    sets: $('sets'), bestiary: $('bestiary'), introKnight: $('intro-knight'),
    hudSet: $('hud-set'), hudScore: $('hud-score'), hudCount: $('hud-count'), dots: $('dots'), quit: $('btn-quit'),
    stage: $('stage'), knight: $('knight'), lurker: $('lurker'), monster: $('monster'), bush: $('bush'), fx: $('fx'), banner: $('banner'), rays: $('rays'),
    form: $('form'), qnum: $('qnum'), secs: $('secs'), prompt: $('prompt'), fill: $('timer-fill'), answer: $('answer'), feedback: $('feedback'),
    resSet: $('res-set'), resScore: $('res-score'), resBand: $('res-band'), resVerdict: $('res-verdict'), resEmoji: $('res-emoji'), resLog: $('res-log'),
    again: $('btn-again'), home: $('btn-home'),
  };

  const state = { set: 0, qs: [], i: 0, score: 0, results: [], phase: 'idle', t0: 0, raf: 0, nextTimer: 0, lastSubmit: 0, run: 0 };

  // ---------- 배경: 하늘이 점수에 따라 아침 → 노을 → 별밤으로 ----------
  function setProgress(score) {
    const p = Math.max(0, Math.min(1, score / 1000));
    const clamp = (v) => Math.max(0, Math.min(1, v));
    const skies = el.world.querySelectorAll('.sky');
    skies[1].style.opacity = clamp(p / 0.25);
    skies[2].style.opacity = clamp((p - 0.25) / 0.2);
    skies[3].style.opacity = clamp((p - 0.45) / 0.19);
    const night = clamp((p - 0.45) / 0.19);
    el.world.style.setProperty('--night', night.toFixed(3));
    el.world.querySelector('.dusk').style.opacity = (clamp((p - 0.2) / 0.44) * 0.6).toFixed(3);
    motes.night = night;
  }

  // ---------- 꽃가루 · 반딧불 ----------
  const motes = {
    night: 0, list: [], ctx: null, w: 0, h: 0,
    init() {
      const c = el.motes;
      this.ctx = c.getContext('2d');
      const resize = () => {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        this.w = innerWidth; this.h = innerHeight;
        c.width = this.w * dpr; c.height = this.h * dpr;
        this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize(); addEventListener('resize', resize);
      const n = RM ? 0 : Math.round(Math.min(60, (innerWidth * innerHeight) / 18000));
      for (let i = 0; i < n; i++) this.list.push(this.spawn(true));
      const loop = (t) => { this.draw(t); requestAnimationFrame(loop); };
      if (n) requestAnimationFrame(loop);
    },
    spawn(any) {
      const petal = Math.random() < 0.35;
      return {
        petal, x: Math.random() * this.w, y: any ? Math.random() * this.h : (petal ? -10 : this.h + 10),
        r: petal ? 3 + Math.random() * 3 : 1 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 0.25, vy: petal ? 0.25 + Math.random() * 0.35 : -(0.12 + Math.random() * 0.25),
        ph: Math.random() * 6.28, rot: Math.random() * 6.28,
      };
    },
    draw(t) {
      if (document.hidden) return;
      const ctx = this.ctx, nt = this.night;
      ctx.clearRect(0, 0, this.w, this.h);
      for (let i = 0; i < this.list.length; i++) {
        const m = this.list[i];
        m.x += m.vx + Math.sin(t / 1400 + m.ph) * 0.25; m.y += m.vy; m.rot += 0.01;
        if (m.y < -20 || m.y > this.h + 20 || m.x < -20 || m.x > this.w + 20) { this.list[i] = this.spawn(false); continue; }
        if (m.petal) {
          ctx.save(); ctx.translate(m.x, m.y); ctx.rotate(m.rot);
          ctx.fillStyle = `rgba(255,170,200,${0.75 - nt * 0.4})`;
          ctx.beginPath(); ctx.ellipse(0, 0, m.r, m.r * 0.6, 0, 0, 6.28); ctx.fill(); ctx.restore();
        } else {
          const tw = 0.5 + 0.5 * Math.sin(t / 500 + m.ph);
          const a = (0.35 + nt * 0.6) * (0.5 + tw * 0.5);
          const r = m.r * (1 + nt * 0.8);
          const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, r * 4);
          g.addColorStop(0, `rgba(255,${240 - nt * 20},${170 - nt * 60},${a})`);
          g.addColorStop(1, 'rgba(255,230,150,0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(m.x, m.y, r * 4, 0, 6.28); ctx.fill();
        }
      }
    },
  };

  // ---------- 화면 ----------
  function show(name) {
    for (const s of [el.intro, el.play, el.results]) s.hidden = s.id !== name;
    document.body.classList.toggle('playing', name === 'play');
    window.scrollTo(0, 0);
  }

  // 휴대폰 키보드가 올라와도 전투 화면 전체가 보이도록 실제 보이는 영역에 맞춰요
  function fitViewport() {
    const vv = window.visualViewport;
    const root = document.documentElement.style;
    root.setProperty('--vvh', (vv ? vv.height : innerHeight) + 'px');
    root.setProperty('--vvt', (vv ? vv.offsetTop : 0) + 'px');
  }

  function buildIntro() {
    el.bestiary.innerHTML = ORDER.map((t) =>
      `<li><span class="mini">${ART.monsterSVG(t)}</span><span class="bn">${TIERS[t].short}</span><span class="bp chip t-${t}">+${TIERS[t].score}</span></li>`).join('');
    el.sets.innerHTML = SETS.map((s, i) =>
      `<button class="set-btn" type="button" data-set="${i}">
        <span class="set-emoji" aria-hidden="true">${s.emoji}</span>
        <span class="set-text"><span class="set-no">${i + 1}권</span><span class="set-title">${esc(s.title)}</span><span class="set-sub">${esc(s.sub)}</span></span>
        <span class="set-go">${s.questions.length}문제 ›</span>
      </button>`).join('');
    el.introKnight.innerHTML = ART.KNIGHT;
  }

  // ---------- 진행 ----------
  function startSet(idx) {
    state.run++;
    clearTimeout(state.nextTimer); cancelAnimationFrame(state.raf);
    state.set = idx; state.qs = SETS[idx].questions; state.i = 0; state.score = 0; state.results = [];
    el.hudSet.textContent = `${idx + 1}권`;
    el.hudScore.textContent = '0';
    el.dots.innerHTML = state.qs.map(() => '<i></i>').join('');
    el.knight.innerHTML = ART.KNIGHT;
    el.lurker.innerHTML = ART.LURKER;
    el.bush.innerHTML = ART.BUSH;
    setProgress(0);
    show('play');
    el.answer.focus({ preventScroll: true });
    startRound();
  }

  function startRound() {
    const q = state.qs[state.i];
    state.phase = 'answering';
    el.banner.hidden = true; el.banner.className = 'banner'; el.banner.innerHTML = '';
    el.monster.className = 'monster-wrap'; el.monster.innerHTML = '';
    el.monster.getAnimations().forEach((a) => a.cancel());
    el.knight.getAnimations().forEach((a) => a.cancel());
    el.knight.classList.remove('sad', 'cheer');
    el.lurker.classList.remove('angry'); el.lurker.style.transform = '';
    el.lurker.classList.add('on'); el.bush.classList.remove('away');
    el.rays.classList.remove('on');
    el.fx.innerHTML = '';
    const n = state.i + 1, total = state.qs.length;
    el.qnum.textContent = `질문 ${n}`;
    el.hudCount.textContent = `질문 ${n} / ${total}`;
    [...el.dots.children].forEach((d, i) => d.classList.toggle('now', i === state.i));
    el.prompt.textContent = q.q;
    el.prompt.classList.remove('enter'); void el.prompt.offsetWidth; el.prompt.classList.add('enter');
    el.answer.value = '';
    el.feedback.textContent = ''; el.feedback.className = 'feedback';
    el.answer.focus({ preventScroll: true });
    state.t0 = performance.now();
    tick();
  }

  function tick() {
    if (state.phase !== 'answering') return;
    const left = Math.max(0, ROUND_MS - (performance.now() - state.t0));
    const frac = left / ROUND_MS;
    el.fill.style.transform = `scaleX(${frac})`;
    el.fill.className = 'timer-fill' + (frac < 0.2 ? ' low' : frac < 0.5 ? ' mid' : '');
    const secs = Math.ceil(left / 1000);
    if (el.secs.textContent !== String(secs)) el.secs.textContent = secs;
    el.secs.classList.toggle('urgent', left <= 5000);
    if (left <= 0) { timeout(); return; }
    state.raf = requestAnimationFrame(tick);
  }

  function onSubmit(e) {
    e.preventDefault();
    if (state.phase === 'result') { next(); return; }
    if (state.phase !== 'answering') return;
    const now = performance.now();
    if (now - state.lastSubmit < 150) return;
    state.lastSubmit = now;
    const raw = el.answer.value.trim();
    if (!raw) return;
    const q = state.qs[state.i];
    const res = judge(q, raw);
    if (res.kind === 'hit') return resolve(res, raw);
    const msg = res.kind === 'nope' ? res.msg
      : res.kind === 'spell' ? `“${raw}” — 비슷한 답이 여럿이에요. 철자를 확인해 주세요`
      : `“${raw}” — 정원에 없는 답이에요. 다시!`;
    el.feedback.textContent = msg; el.feedback.className = 'feedback bad';
    el.form.classList.remove('shake'); void el.form.offsetWidth; el.form.classList.add('shake');
    el.answer.value = '';
  }

  async function resolve(res, raw) {
    state.phase = 'battle';
    cancelAnimationFrame(state.raf);
    const run = state.run;
    const t = res.entry.tier;
    const rec = { q: state.qs[state.i], raw, entry: res.entry, tier: t, pts: TIERS[t].score, how: res.how };
    state.results.push(rec);
    el.feedback.textContent = '';
    el.answer.value = '';
    await battle(rec, run);
    if (run !== state.run) return;
    afterRound(t === 'l' ? 3000 : 2000);
  }

  async function timeout() {
    state.phase = 'battle';
    const run = state.run;
    state.results.push({ q: state.qs[state.i], raw: '', entry: null, tier: null, pts: 0 });
    el.fill.style.transform = 'scaleX(0)';
    el.lurker.classList.add('angry');
    await anim(el.lurker, [{ transform: 'none' }, { transform: 'translateX(-6%) scale(1.08)', offset: 0.3 }, { transform: 'translateX(40%) scale(.8)', opacity: 0 }], 900, 'ease-in');
    if (run !== state.run) return;
    el.lurker.classList.remove('on');
    el.lurker.getAnimations().forEach((a) => a.cancel());
    el.knight.classList.add('sad');
    paintDot(null);
    showBanner(`<div class="b-tier">🥀 시간 초과</div><div class="b-sub">괴물이 수풀 속으로 숨어 버렸어요 · +0</div>`);
    afterRound(1800);
  }

  function afterRound(ms) {
    state.phase = 'result';
    el.banner.insertAdjacentHTML('beforeend', `<div class="b-next">${state.i + 1 < state.qs.length ? '화면을 누르면 바로 다음 질문' : '화면을 누르면 결과 보기'}</div>`);
    clearTimeout(state.nextTimer);
    state.nextTimer = setTimeout(next, RM ? 1200 : ms);
  }

  function next() {
    if (state.phase !== 'result') return;
    clearTimeout(state.nextTimer);
    state.i++;
    if (state.i >= state.qs.length) finish();
    else startRound();
  }

  // ---------- 전투 연출 ----------
  function showBanner(html, legend) {
    el.banner.innerHTML = html;
    el.banner.className = 'banner' + (legend ? ' legend' : '');
    el.banner.hidden = false;
  }

  function paintDot(t) {
    const d = el.dots.children[state.i];
    if (!d) return;
    d.classList.remove('now');
    d.style.background = t ? `var(--t-${t})` : 'var(--t-m)';
  }

  function centerOf(node) {
    const s = el.stage.getBoundingClientRect(), r = node.getBoundingClientRect();
    return { x: r.left - s.left + r.width / 2, y: r.top - s.top + r.height / 2, w: r.width, h: r.height, top: r.top - s.top, left: r.left - s.left };
  }

  async function battle(rec, run) {
    const t = rec.tier, T = TIERS[t];
    // 1) 수풀 속 그림자가 걷히고 괴물 등장
    el.lurker.classList.remove('on');
    el.bush.classList.add('away');
    el.monster.className = `monster-wrap t-${t}`;
    el.monster.innerHTML = ART.monsterSVG(t);
    await anim(el.monster, [
      { opacity: 0, transform: 'translateX(16%) scale(.6)' },
      { opacity: 1, transform: 'translateX(0) scale(1.08)', offset: 0.7 },
      { opacity: 1, transform: 'none' }], t === 'l' ? 650 : 420, 'ease-out');
    if (run !== state.run) return;
    if (t === 'l') {
      el.rays.classList.add('on');
      const m = centerOf(el.monster);
      const flame = document.createElement('div');
      flame.className = 'flame';
      flame.style.left = (m.left + m.w * 0.08) + 'px';
      flame.style.top = (m.top + m.h * 0.42) + 'px';
      el.fx.appendChild(flame);
      shake(10, 500);
      await wait(700);
    } else if (RANK[t] >= 3) {
      await wait(220);
    }
    if (run !== state.run) return;

    // 2) 기사의 돌진과 일격
    const k = el.knight.getBoundingClientRect(), m = el.monster.getBoundingClientRect();
    const dx = Math.max(0, (m.left + m.width * 0.16) - (k.left + k.width * 0.78));
    const dash = anim(el.knight, [
      { transform: 'none' },
      { transform: `translateX(${dx}px) translateY(-8%)`, offset: 0.42 },
      { transform: `translateX(${dx}px)`, offset: 0.68 },
      { transform: 'none' }], 1050, 'ease-in-out');
    const sword = el.knight.querySelector('.k-sword');
    setTimeout(() => sword && anim(sword, [
      { transform: 'rotate(0deg)' }, { transform: 'rotate(-35deg)', offset: 0.35 },
      { transform: 'rotate(115deg)', offset: 0.62 }, { transform: 'rotate(0deg)' }], 640, 'ease-in-out'), RM ? 0 : 260);
    await wait(470);
    if (run !== state.run) return;

    // 3) 명중!
    impact(rec);
    await dash;
    if (run !== state.run) return;

    // 4) 괴물이 꽃잎으로 흩어짐
    await anim(el.monster, [
      { opacity: 1, transform: 'none', filter: 'brightness(1)' },
      { opacity: 0, transform: 'translateY(6%) scale(.35) rotate(-8deg)', filter: 'brightness(2.6)' }], 520, 'ease-in');
    el.monster.innerHTML = '';
    el.knight.classList.remove('cheer'); void el.knight.offsetWidth; el.knight.classList.add('cheer');
  }

  function shake(amp, ms) {
    el.stage.style.setProperty('--amp', amp + 'px');
    el.stage.style.setProperty('--shake-ms', ms + 'ms');
    el.stage.classList.remove('shake'); void el.stage.offsetWidth; el.stage.classList.add('shake');
  }

  function impact(rec) {
    const t = rec.tier, T = TIERS[t], m = centerOf(el.monster);
    // 베기 자국
    const slash = document.createElement('div');
    slash.className = 'slash';
    slash.style.left = m.x + 'px'; slash.style.top = m.y + 'px';
    slash.innerHTML = `<svg viewBox="0 0 100 100"><path d="M14 84 Q44 6 90 22" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M14 84 Q44 6 90 22" fill="none" stroke="${t === 'l' ? '#ffd34d' : '#bfe3ff'}" stroke-width="3.5" stroke-linecap="round"/></svg>`;
    el.fx.appendChild(slash);
    if (RANK[t] >= 2) { el.stage.classList.remove('flash'); void el.stage.offsetWidth; el.stage.classList.add('flash'); }
    shake([2, 3, 5, 8, 12, 16][RANK[t]], 260 + RANK[t] * 60);
    anim(el.monster, [{ filter: 'brightness(1)' }, { filter: 'brightness(3) saturate(0)' }, { filter: 'brightness(1)' }], 260);
    // 꽃잎
    const colors = PETALS[t], count = RM ? 0 : 10 + RANK[t] * 6;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'petal';
      const a = Math.random() * Math.PI * 2, d = (40 + Math.random() * 70) * (1 + RANK[t] * 0.25);
      p.style.left = (m.x + (Math.random() - 0.5) * m.w * 0.5) + 'px';
      p.style.top = (m.y + (Math.random() - 0.5) * m.h * 0.5) + 'px';
      p.style.background = colors[i % colors.length];
      p.style.setProperty('--dx', Math.cos(a) * d + 'px');
      p.style.setProperty('--dy', Math.sin(a) * d * 0.8 - 20 + 'px');
      p.style.setProperty('--rot', (Math.random() * 540 - 270) + 'deg');
      p.style.animationDelay = Math.random() * 0.12 + 's';
      el.fx.appendChild(p);
    }
    // 점수
    const pop = document.createElement('div');
    pop.className = 'pop';
    pop.textContent = `+${T.score}`;
    pop.style.left = m.x + 'px'; pop.style.top = Math.max(4, m.top - 10) + 'px';
    pop.style.color = `var(--t-${t})`;
    el.fx.appendChild(pop);
    state.score += rec.pts;
    el.hudScore.textContent = state.score;
    el.hudScore.classList.remove('bump'); void el.hudScore.offsetWidth; el.hudScore.classList.add('bump');
    paintDot(t);
    setProgress(state.score);
    const fix = rec.how === 'fuzzy' && norm(rec.raw) !== norm(rec.entry.name) ? `<div class="b-fix">‘${esc(rec.raw)}’ → ${esc(rec.entry.name)}(으)로 알아들었어요</div>` : '';
    showBanner(
      `<div class="b-tier">${t === 'l' ? '✨ ' : ''}${T.emoji} ${T.name}${t === 'l' ? '! ✨' : ''} <b style="color:var(--t-${t})">+${T.score}</b></div>
       <div class="b-ans">“${esc(rec.entry.name)}”</div>${fix}
       <div class="b-sub">${T.defeat}</div>`, t === 'l');
  }

  // ---------- 결과 ----------
  function finish() {
    state.phase = 'done';
    cancelAnimationFrame(state.raf);
    const total = state.score;
    const band = BANDS.find((b) => total >= b.min);
    const set = SETS[state.set];
    el.resSet.textContent = `${state.set + 1}권 · ${set.title}`;
    el.resBand.textContent = `${band.emoji} ${band.title}`;
    el.resVerdict.textContent = band.verdict;
    el.resEmoji.textContent = state.results.map((r) => (r.tier ? TIERS[r.tier].emoji : '🥀')).join('');
    el.resLog.innerHTML = state.results.map((r, i) => logItem(r, i)).join('');
    show('results');
    countUp(el.resScore, total);
  }

  function logItem(r, i) {
    const q = r.q;
    const gem = allEntries(q).find((e) => e.tier === 'l');
    const lines = ORDER.map((t) => {
      const names = allEntries(q).filter((e) => e.tier === t)
        .map((e) => (r.entry === e ? `<mark>${esc(e.name)}</mark>` : esc(e.name)));
      return names.length ? `<p class="tier-line">${chip(t)}${names.join(', ')}</p>` : '';
    }).join('');
    const ans = r.entry ? esc(r.entry.name) : '—';
    return `<li>
      <button class="log-row" type="button" aria-expanded="false">
        <span class="log-n">${i + 1}</span>
        <span class="log-q">${esc(q.q)}<span class="log-a">${ans}</span></span>
        <span class="log-pts">${chip(r.tier)}<br>+${r.pts}</span>
      </button>
      <div class="log-detail" hidden>
        <p class="gem">✨ 만에 하나: <b>${esc(gem ? gem.name : '')}</b>${q.note ? ` — ${esc(q.note)}` : ''}</p>
        ${lines}
      </div>
    </li>`;
  }

  function countUp(node, to) {
    if (RM) { node.textContent = to; return; }
    const t0 = performance.now(), dur = 900;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      node.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // ---------- 이벤트 ----------
  el.sets.addEventListener('click', (e) => {
    const b = e.target.closest('[data-set]');
    if (b) startSet(Number(b.dataset.set));
  });
  el.form.addEventListener('submit', onSubmit);
  el.stage.addEventListener('click', () => { if (state.phase === 'result') next(); });
  el.quit.addEventListener('click', () => {
    if (state.phase === 'done' || confirm('퀘스트를 그만두고 처음 화면으로 갈까요?')) {
      state.run++; state.phase = 'idle';
      clearTimeout(state.nextTimer); cancelAnimationFrame(state.raf);
      setProgress(0); show('intro');
    }
  });
  el.again.addEventListener('click', () => startSet(state.set));
  el.home.addEventListener('click', () => { setProgress(0); show('intro'); });
  el.resLog.addEventListener('click', (e) => {
    const row = e.target.closest('.log-row');
    if (!row) return;
    const det = row.nextElementSibling;
    det.hidden = !det.hidden;
    row.setAttribute('aria-expanded', String(!det.hidden));
  });

  // ---------- 시작 ----------
  fitViewport();
  if (window.visualViewport) {
    visualViewport.addEventListener('resize', fitViewport);
    visualViewport.addEventListener('scroll', fitViewport);
  } else addEventListener('resize', fitViewport);
  el.garden.innerHTML = ART.buildGarden();
  buildIntro();
  motes.init();
  setProgress(0);

  // 콘솔에서 답 판정을 시험해 볼 수 있어요: manehana.judge('mountains', '시내')
  window.manehana = {
    judge(id, raw) {
      for (const s of SETS) for (const q of s.questions) if (q.id === id) { const r = judge(q, raw); return r.entry ? { kind: r.kind, how: r.how, name: r.entry.name, tier: r.entry.tier } : r; }
      return null;
    },
  };
})();
