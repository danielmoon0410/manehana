/* 만에 하나 — 그림 (기사, 괴물, 정원 배경). 모두 손으로 그린 SVG예요. */
(function () {
  'use strict';
  const INK = '#2b2140';
  const G = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;

  // 전신갑주를 입은 정원의 기사 (오른쪽을 바라봄)
  const KNIGHT = `
<svg class="knight-svg" viewBox="0 0 120 150" aria-hidden="true">
  <g ${G}>
    <path class="k-cape" d="M46 72 C36 90 28 112 20 136 C32 133 42 136 52 140 C52 118 55 94 59 74 Z" fill="#b3263a"/>
    <path d="M64 110 L66 134 L78 134 L76 110 Z" fill="#9aa6b8"/>
    <path d="M48 110 L46 134 L58 134 L60 110 Z" fill="#c9d1dd"/>
    <path d="M45 132 H59 V141 H39 C39 136 41 132 45 132 Z" fill="#6b4a33"/>
    <path d="M65 132 H80 C84 132 86 136 86 141 H65 Z" fill="#6b4a33"/>
    <path d="M42 76 C50 69 72 69 80 76 L78 114 C68 118 54 118 44 114 Z" fill="#d9e0ea"/>
    <path d="M50 78 C56 76 66 76 72 78 L71 118 C64 121 58 121 51 118 Z" fill="#fbf6ea"/>
    <path d="M59 84 H63 V91 H69 V95 H63 V108 H59 V95 H53 V91 H59 Z" fill="#e2a93b" stroke-width="1.6"/>
    <rect x="45" y="104" width="32" height="6" rx="2" fill="#e2a93b"/>
    <ellipse cx="45" cy="79" rx="9" ry="7" fill="#eef2f7"/>
    <ellipse cx="78" cy="79" rx="9" ry="7" fill="#eef2f7"/>
  </g>
  <g class="k-head" ${G}>
    <path class="k-plume" d="M58 25 C50 8 33 8 23 19 C33 19 38 25 39 33 C45 27 51 25 58 25 Z" fill="#c8323f"/>
    <circle cx="62" cy="48" r="25" fill="#e6ebf2"/>
    <path d="M51 41 H86 Q89 51 85 60 H53 Q49 51 51 41 Z" fill="#c9d1dd"/>
    <path d="M57 49 H82" stroke-width="3.5"/>
    <path d="M71 44 V57" stroke-width="3"/>
    <path d="M43 40 Q47 29 57 25" fill="none" stroke="#fff" stroke-width="3" opacity=".85"/>
  </g>
  <g class="k-shield" ${G}>
    <path d="M22 80 Q35 73 48 80 L47 102 Q42 117 35 121 Q27 115 24 102 Z" fill="#2f5fa8"/>
    <path d="M28 83 Q35 79.5 43 83" fill="none" stroke="#7ea4e0" stroke-width="2"/>
    <path d="M33 86 H37 V96 H44 V100 H37 V113 H33 V100 H26 V96 H33 Z" fill="#f2c14e" stroke-width="1.5"/>
  </g>
  <g class="k-sword">
    <path d="M80 82 C88 84 92 90 91 98" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
    <path d="M80 82 C88 84 92 90 91 98" fill="none" stroke="#c9d1dd" stroke-width="5" stroke-linecap="round"/>
    <g stroke="${INK}" stroke-width="2.5" stroke-linejoin="round">
      <path class="k-blade" d="M87.5 90 L88.5 30 L91 21 L93.5 30 L94.5 90 Z" fill="#f4f8ff"/>
      <path d="M91 32 V86" stroke="#b9c6d8" stroke-width="1.5"/>
      <rect x="80" y="88" width="22" height="6" rx="2.5" fill="#e2a93b"/>
      <rect x="88" y="94" width="6" height="11" rx="2" fill="#6b4a33"/>
      <circle cx="91" cy="108" r="3.6" fill="#e2a93b"/>
    </g>
  </g>
</svg>`;

  // 괴물 도감 (모두 왼쪽을 바라봄)
  const MONSTERS = {
    // 가시덤불 슬라임 — 마 13:7
    c: { vb: '0 0 100 86', svg: `
  <g ${G}>
    <path d="M8 80 C4 58 14 38 32 30 C46 20 68 22 80 34 C93 46 97 64 92 80 Z" fill="#6cc25b"/>
    <path d="M18 72 C16 60 21 48 31 42" fill="none" stroke="#b6eb9f" stroke-width="4"/>
    <path d="M24 36 C34 24 50 22 62 26 C72 29 80 34 84 42" fill="none" stroke="#2f6b2a" stroke-width="6"/>
    <path d="M33 27 L29 17 L38 25 Z M48 23 L48 12 L55 22 Z M68 28 L74 19 L74 31 Z M80 37 L90 33 L84 42 Z" fill="#2f6b2a" stroke-width="2"/>
    <circle cx="60" cy="25" r="7" fill="#ff6f9c"/>
    <path d="M56.5 24.5 Q60 20 63.5 24.5 Q60 28.5 56.5 24.5" fill="none" stroke-width="1.6"/>
    <ellipse cx="32" cy="54" rx="8" ry="10" fill="#fff"/>
    <ellipse cx="54" cy="54" rx="8" ry="10" fill="#fff"/>
    <circle cx="29" cy="56" r="4.5" fill="${INK}" stroke="none"/>
    <circle cx="51" cy="56" r="4.5" fill="${INK}" stroke="none"/>
    <circle cx="27.6" cy="54" r="1.4" fill="#fff" stroke="none"/>
    <circle cx="49.6" cy="54" r="1.4" fill="#fff" stroke="none"/>
    <path d="M23 41 L37 46 M45 46 L59 41" stroke-width="3.2"/>
    <path d="M34 69 Q42 74 50 69" fill="none"/>
  </g>` },

    // 포도원의 작은 여우 — 아 2:15
    x: { vb: '0 0 120 112', svg: `
  <g ${G}>
    <path d="M80 102 C104 106 120 86 113 62 C109 46 97 39 89 45 C98 58 100 78 84 90 Z" fill="#f08a3c"/>
    <path d="M113 62 C109 46 97 39 89 45 C95 49 99 55 101 63 C105 61 110 61 113 62 Z" fill="#fff4e6"/>
    <path d="M38 106 C34 86 42 64 60 60 C78 58 90 78 88 106 Z" fill="#f08a3c"/>
    <path d="M46 104 C44 88 50 75 58 73 C64 83 64 95 60 106 Z" fill="#fff4e6"/>
    <path d="M44 100 H56 V107 H44 Z M64 100 H76 V107 H64 Z" fill="#3a2a2a"/>
    <path d="M42 35 L38 13 L55 30 Z" fill="#f08a3c"/>
    <path d="M56 32 L65 12 L69 38 Z" fill="#f08a3c"/>
    <path d="M22 52 C26 40 36 32 50 31 C63 31 70 40 68 51 C66 61 56 66 46 64 C36 63 27 60 22 52 Z" fill="#f08a3c"/>
    <path d="M42.5 31 L40.5 20 L49 29 Z M58.5 31 L63 21 L65.5 34 Z" fill="#3a2a2a" stroke="none"/>
    <path d="M22 52 C30 50 40 53 46 59 C38 64 29 61 22 52 Z" fill="#fff4e6"/>
    <circle cx="21" cy="51" r="3.4" fill="${INK}"/>
    <path d="M42 45 Q47 41 52 45" fill="none"/>
    <path d="M40 39.5 L53 38.5" stroke-width="2.6"/>
    <path d="M33 60 Q37 62 41 58" fill="none" stroke-width="2"/>
    <path d="M30 60 L33 55" stroke="#4d7a2a" stroke-width="2.4"/>
    <circle cx="26" cy="66" r="4.2" fill="#7b4fb3" stroke-width="2"/>
    <circle cx="34" cy="66" r="4.2" fill="#7b4fb3" stroke-width="2"/>
    <circle cx="30" cy="72.5" r="4.2" fill="#7b4fb3" stroke-width="2"/>
  </g>` },

    // 숲의 멧돼지 — 시 80:13
    s: { vb: '0 0 150 112', svg: `
  <g ${G}>
    <path d="M136 62 C147 57 148 71 140 69" fill="none" stroke-width="2.6"/>
    <path d="M108 88 L106 106 L118 106 L120 88 Z" fill="#5a3424"/>
    <path d="M34 70 C34 46 62 32 98 36 C128 40 142 58 138 78 C134 96 112 100 82 100 C54 100 34 92 34 70 Z" fill="#7a4a32"/>
    <path d="M52 92 C72 98 100 98 124 90" fill="none" stroke="#9b6a4c" stroke-width="5"/>
    <path d="M52 46 L56 27 L65 40 L72 21 L80 37 L88 21 L95 37 L104 25 L107 41 L117 33 L115 48 Z" fill="#3e2418"/>
    <path d="M46 88 L44 106 L56 106 L58 88 Z M66 92 L66 106 L78 106 L78 92 Z" fill="#5a3424"/>
    <path d="M44 102 H56 V107 H44 Z M66 102 H78 V107 H66 Z M106 102 H118 V107 H106 Z" fill="${INK}"/>
    <path d="M40 49 L46 30 L57 49 Z" fill="#8a5538"/>
    <path d="M10 74 C10 58 24 46 42 46 C56 46 62 58 60 72 C58 86 44 92 28 90 C16 88 10 82 10 74 Z" fill="#8a5538"/>
    <ellipse cx="13" cy="76" rx="9" ry="9.5" fill="#d49a84"/>
    <circle cx="10.5" cy="74" r="1.9" fill="${INK}" stroke="none"/>
    <circle cx="15.5" cy="79" r="1.9" fill="${INK}" stroke="none"/>
    <path d="M25 87 Q11 90 12 69 Q18 80 29 82 Z" fill="#fff8e8"/>
    <circle cx="37" cy="62" r="4.2" fill="#ff3b3b"/>
    <path d="M28 53 L43 59" stroke-width="3.6"/>
  </g>` },

    // 우는 사자 — 벧전 5:8
    r: { vb: '0 0 170 130', svg: `
  <g ${G}>
    <path d="M146 80 C162 74 168 58 160 46" fill="none" stroke-width="5"/>
    <path d="M155 49 C150 38 163 31 166 41 C169 48 161 52 155 49 Z" fill="#8a4b1f"/>
    <path d="M124 96 L122 124 L138 124 L140 96 Z" fill="#d9a043"/>
    <path d="M62 74 C62 56 84 48 112 50 C140 52 152 66 150 88 C148 106 132 112 110 112 L76 112 C64 104 60 90 62 74 Z" fill="#e8b453"/>
    <path d="M66 96 L64 124 L80 124 L82 96 Z M88 100 L88 124 L102 124 L102 100 Z" fill="#e8b453"/>
    <path d="M68 124 V119 M73 124 V119 M92 124 V119 M97 124 V119 M127 124 V119 M132 124 V119" stroke-width="2"/>
    <path d="M97.8 62.6 L84.2 68.8 L91.2 82.0 L76.3 81.7 L76.9 96.6 L63.6 90.0 L57.7 103.6 L48.6 91.8 L37.3 101.6 L34.3 87.0 L19.9 90.9 L23.4 76.4 L8.8 73.7 L18.3 62.2 L6.2 53.4 L19.8 47.2 L12.8 34.0 L27.7 34.3 L27.1 19.4 L40.4 26.0 L46.3 12.4 L55.4 24.2 L66.7 14.4 L69.7 29.0 L84.1 25.1 L80.6 39.6 L95.2 42.3 L85.7 53.8 Z" fill="#b5561c"/>
    <path d="M86.2 69.3 L74.2 71.5 L77.9 83.0 L66.2 79.8 L64.5 91.8 L55.3 83.8 L48.6 93.8 L43.8 82.7 L33.4 88.8 L33.9 76.7 L21.8 77.7 L27.6 67.0 L16.3 62.6 L26.1 55.5 L17.8 46.7 L29.8 44.5 L26.1 33.0 L37.8 36.2 L39.5 24.2 L48.7 32.2 L55.4 22.2 L60.2 33.3 L70.6 27.2 L70.1 39.3 L82.2 38.3 L76.4 49.0 L87.7 53.4 L77.9 60.5 Z" fill="#d9772a" stroke-width="2"/>
    <circle cx="64" cy="38" r="6" fill="#f1c56a"/>
    <circle cx="50" cy="62" r="23" fill="#f1c56a"/>
    <ellipse cx="36" cy="66" rx="14" ry="11" fill="#fbe2a8"/>
    <path d="M23 67 C20 82 31 91 42 86 C46 82 44 74 40 70 Z" fill="#7a1f2b"/>
    <path d="M26 69 L28.5 77 L31 69.5 Z M36 71 L37.5 77 L39.5 72 Z" fill="#fff" stroke-width="1.5"/>
    <path d="M21 57 Q26 52.5 31 57 Q26 62 21 57 Z" fill="${INK}"/>
    <circle cx="46" cy="57" r="3.2" fill="${INK}" stroke="none"/>
    <path d="M39 50 L54 54" stroke-width="3.4"/>
  </g>` },

    // 거인 골리앗 — 삼상 17
    d: { vb: '0 0 130 210', svg: `
  <defs><pattern id="mh-scales" width="10" height="8" patternUnits="userSpaceOnUse"><path d="M0 8 Q5 0 10 8" fill="none" stroke="#7a5222" stroke-width="1.6"/></pattern></defs>
  <g ${G}>
    <path d="M22 30 L26 204" stroke-width="10"/>
    <path d="M22 30 L26 204" stroke="#8a5a32" stroke-width="5"/>
    <path d="M21 2 L30 24 L22 35 L13 24 Z" fill="#c98a3a"/>
    <path d="M98 82 C110 94 112 116 104 136" fill="none" stroke-width="18"/>
    <path d="M98 82 C110 94 112 116 104 136" fill="none" stroke="#d9a27a" stroke-width="12"/>
    <circle cx="104" cy="138" r="8.5" fill="#d9a27a"/>
    <path d="M44 150 L42 192 L60 192 L62 150 Z M72 150 L72 192 L90 192 L90 150 Z" fill="#d9a27a"/>
    <path d="M42 164 H60 V190 H42 Z M72 164 H90 V190 H72 Z" fill="#c98a3a"/>
    <path d="M38 188 H62 V197 H36 C36 192 36 188 38 188 Z M70 188 H92 C96 188 98 192 98 197 H70 Z" fill="#6b4a33"/>
    <path d="M38 138 L35 162 L97 162 L94 138 Z" fill="#8a5a32"/>
    <path d="M48 142 V161 M58 142 V161 M68 142 V161 M78 142 V161 M88 142 V161" stroke-width="2"/>
    <path d="M34 78 C38 64 94 64 100 78 L96 144 C80 152 52 152 38 144 Z" fill="#c9923f"/>
    <path d="M36 80 C40 68 92 68 98 80 L94 142 C80 149 54 149 40 142 Z" fill="url(#mh-scales)" stroke="none"/>
    <rect x="36" y="134" width="62" height="9" rx="3" fill="#6b4a33"/>
    <path d="M40 84 C28 92 22 102 24 114" fill="none" stroke-width="18"/>
    <path d="M40 84 C28 92 22 102 24 114" fill="none" stroke="#d9a27a" stroke-width="12"/>
    <circle cx="24" cy="114" r="8.5" fill="#d9a27a"/>
    <circle cx="66" cy="50" r="22" fill="#d9a27a"/>
    <path d="M44 52 C44 78 58 89 68 89 C80 89 90 77 88 52 C82 62 72 64 66 64 C60 64 50 60 44 52 Z" fill="#2e2222"/>
    <path d="M57 73 H71" stroke="#c0504a" stroke-width="3"/>
    <path d="M51 51 Q45 57 51 60" fill="#d9a27a" stroke-width="2.4"/>
    <path d="M50 43 L60 47 M66 47 L76 43" stroke-width="3.2"/>
    <circle cx="55" cy="50.5" r="2.5" fill="${INK}" stroke="none"/>
    <circle cx="70" cy="50.5" r="2.5" fill="${INK}" stroke="none"/>
    <path d="M42 44 C42 19 90 19 90 44 Z" fill="#c98a3a"/>
    <rect x="40" y="40" width="52" height="7" rx="3" fill="#a86f2a"/>
    <rect x="58" y="44" width="5" height="12" rx="1.5" fill="#a86f2a"/>
    <path d="M60 22 C62 7 79 5 85 14 C77 14 71 18 70 24 Z" fill="#b3263a"/>
    <path d="M50 30 Q56 24 64 23" fill="none" stroke="#f1c27a" stroke-width="2.5"/>
  </g>` },

    // 붉은 용 (옛 뱀) — 계 12:9
    l: { vb: '0 0 240 210', svg: `
  <g ${G}>
    <g class="m-wing-back">
      <path d="M140 92 L176 14 L184 44 L210 22 L210 58 L238 54 L214 98 Z" fill="#8e1d2c"/>
      <path d="M142 90 L176 16 M148 92 L208 24 M156 96 L236 55" stroke="#5c1220" stroke-width="2.4"/>
    </g>
    <path d="M168 160 C198 168 222 184 214 202 C208 192 194 186 176 182 Z" fill="#c22f36"/>
    <path d="M212 199 L234 190 L227 209 Z" fill="#c22f36"/>
    <path d="M148 150 C170 144 180 170 170 194 L146 194 C150 182 146 166 138 160 Z" fill="#b8282f"/>
    <path d="M146 194 L142 200 M154 194 L152 201 M162 194 L162 201" stroke-width="2.4"/>
    <path d="M96 118 C94 88 122 76 150 84 C178 92 188 128 176 158 C166 182 126 190 106 176 C92 166 96 140 96 118 Z" fill="#d23a3a"/>
    <path d="M118 84 L124 70 L131 84 L138 72 L143 87 L153 77 L155 91 L165 86 L164 99" fill="#f2c14e" stroke-width="2.4"/>
    <path d="M104 120 C104 150 112 172 130 178 C122 160 120 134 124 108 Z" fill="#f6c07a"/>
    <path d="M106 132 L122 128 M107 146 L122 143 M111 160 L124 158" stroke-width="2"/>
    <g class="m-wing-front">
      <path d="M118 92 L94 8 L86 40 L60 22 L66 60 L36 58 L108 110 Z" fill="#a8222f"/>
      <path d="M116 92 L95 11 M112 96 L62 25 M110 104 L39 59" stroke="#5c1220" stroke-width="2.4"/>
    </g>
    <path d="M58 64 C80 54 106 70 116 102 L100 118 C92 98 82 88 64 92 Z" fill="#d23a3a"/>
    <path d="M70 90 C80 90 90 98 96 112" fill="none" stroke="#f6c07a" stroke-width="6"/>
    <path d="M106 160 L98 194 L120 194 L124 160 Z" fill="#b8282f"/>
    <path d="M100 194 L96 201 M108 194 L106 202 M116 194 L116 201" stroke-width="2.4"/>
    <path d="M52 57 C56 40 66 30 82 27 C73 36 67 46 63 59 Z" fill="#f2e2c0"/>
    <path d="M63 62 C71 49 83 44 96 46 C86 50 77 57 71 65 Z" fill="#f2e2c0"/>
    <path d="M14 76 C16 62 32 52 52 54 C68 56 76 66 74 78 C72 88 60 92 46 90 L24 92 C14 90 12 84 14 76 Z" fill="#d23a3a"/>
    <path d="M18 90 C26 101 40 105 55 96 L46 90 Z" fill="#b8282f"/>
    <path d="M16 86 L47 90 L20 95 Z" fill="#5c1220" stroke-width="2"/>
    <path d="M24 87 L26 92 L28 87.5 Z M33 88 L35 93 L37 88.6 Z" fill="#fff" stroke-width="1.3"/>
    <path d="M32 55 L34 42 L40 50 L45 37 L50 50 L56 42 L56 57 Z" fill="#f2c14e" stroke-width="2.4"/>
    <path d="M33 66 Q42 59 51 66 Q42 71 33 66 Z" fill="#ffd34d" stroke-width="2.4"/>
    <path d="M42 62 V70" stroke-width="2.6"/>
    <path d="M28 61 L53 59" stroke-width="3.2"/>
    <circle cx="19" cy="74" r="1.8" fill="${INK}" stroke="none"/>
  </g>` },
  };

  // 수풀 속에 숨은 그림자 괴물
  const LURKER = `
<svg viewBox="0 0 140 110" aria-hidden="true">
  <defs><radialGradient id="mh-lurk" cx="50%" cy="55%" r="50%">
    <stop offset="0" stop-color="#140b26" stop-opacity=".95"/>
    <stop offset=".65" stop-color="#24163f" stop-opacity=".7"/>
    <stop offset="1" stop-color="#24163f" stop-opacity="0"/></radialGradient></defs>
  <ellipse class="lurk-fog" cx="70" cy="58" rx="66" ry="50" fill="url(#mh-lurk)"/>
  <g class="lurk-eyes"><ellipse cx="54" cy="52" rx="7" ry="4.5" fill="#ffe066"/><ellipse cx="82" cy="52" rx="7" ry="4.5" fill="#ffe066"/></g>
</svg>`;

  const BUSH = `
<svg viewBox="0 0 160 70" aria-hidden="true">
  <g ${G}>
    <path d="M6 68 C0 50 14 36 30 40 C34 22 58 16 70 30 C80 14 108 16 112 34 C128 26 150 38 146 54 C156 58 156 68 150 68 Z" fill="#3f8f4a"/>
    <path d="M26 50 C30 44 38 42 44 46 M86 38 C92 32 100 32 104 36" fill="none" stroke="#6cc25b" stroke-width="3"/>
  </g>
  <g stroke="${INK}" stroke-width="1.6">
    <circle cx="40" cy="34" r="5" fill="#ff8fb1"/><circle cx="92" cy="26" r="5" fill="#fff1a8"/>
    <circle cx="124" cy="42" r="5" fill="#ff8fb1"/><circle cx="66" cy="48" r="4" fill="#ffffff"/>
  </g>
</svg>`;

  function monsterSVG(tier, cls) {
    const m = MONSTERS[tier];
    return `<svg class="monster-svg ${cls || ''}" viewBox="${m.vb}" aria-hidden="true">${m.svg}</svg>`;
  }

  // ---------- 정원 배경 ----------
  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function buildGarden() {
    const R = rng(20261213);
    const f = (n) => n.toFixed(1);
    let s = '';
    s += `<svg class="garden" viewBox="0 0 1200 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs>
  <radialGradient id="mh-sun"><stop offset="0" stop-color="#fff9dc"/><stop offset=".3" stop-color="#ffefb0" stop-opacity=".9"/><stop offset="1" stop-color="#ffefb0" stop-opacity="0"/></radialGradient>
  <radialGradient id="mh-moon"><stop offset="0" stop-color="#f4f1ff"/><stop offset=".35" stop-color="#d9d4ff" stop-opacity=".5"/><stop offset="1" stop-color="#d9d4ff" stop-opacity="0"/></radialGradient>
  <radialGradient id="mh-tol"><stop offset="0" stop-color="#fff4b8" stop-opacity=".95"/><stop offset="1" stop-color="#fff4b8" stop-opacity="0"/></radialGradient>
  <linearGradient id="mh-far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a7c9e4"/><stop offset="1" stop-color="#cfe3cf"/></linearGradient>
  <linearGradient id="mh-mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fcf86"/><stop offset="1" stop-color="#5fa968"/></linearGradient>
  <linearGradient id="mh-near" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#79c26a"/><stop offset="1" stop-color="#3e8a4c"/></linearGradient>
  <linearGradient id="mh-path" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe0bc"/><stop offset="1" stop-color="#d9bf8c"/></linearGradient>
</defs>
<g class="g-sun"><circle cx="900" cy="250" r="170" fill="url(#mh-sun)"/><circle cx="900" cy="250" r="52" fill="#fff6d2"/></g>
<g class="g-moon"><circle cx="300" cy="200" r="150" fill="url(#mh-moon)"/><circle cx="300" cy="200" r="40" fill="#f4f1ff"/><circle cx="288" cy="190" r="7" fill="#dcd6f5"/><circle cx="312" cy="212" r="5" fill="#dcd6f5"/></g>
<g class="g-clouds" fill="#fff">`;
    [[180, 150, 1], [620, 110, 0.8], [1040, 170, 1.1], [420, 260, 0.6]].forEach(([x, y, k]) => {
      s += `<g opacity=".85" transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="0" rx="70" ry="24"/><ellipse cx="-30" cy="-14" rx="34" ry="24"/><ellipse cx="22" cy="-20" rx="40" ry="30"/></g>`;
    });
    s += `</g>
<path d="M0 560 C120 500 230 490 340 520 C430 545 500 470 600 455 C700 440 780 500 880 505 C990 510 1080 470 1200 490 V900 H0 Z" fill="url(#mh-far)"/>
<g class="g-castle" fill="#c3d5e8" stroke="#9fb6cf" stroke-width="2">
  <rect x="196" y="450" width="70" height="60"/><rect x="186" y="420" width="22" height="90"/><rect x="254" y="425" width="22" height="85"/><rect x="221" y="400" width="20" height="60"/>
  <path d="M184 420 L197 396 L210 420 Z M252 425 L265 402 L278 425 Z M219 400 L231 374 L243 400 Z" fill="#e8b4c8"/>
  <path d="M231 374 V360 L244 365 L231 370" fill="#f2c14e" stroke="#c98a1b"/>
  <path d="M226 510 V490 Q231 482 236 490 V510 Z" fill="#9fb6cf" stroke="none"/>
</g>
<g class="g-tol" transform="translate(640 455)">
  <circle class="tol-glow" r="190" fill="url(#mh-tol)"/>
  <path d="M-10 10 C-8 -30 -24 -50 -40 -64 M-4 10 C0 -40 6 -60 30 -76 M0 0 C10 -30 30 -40 52 -46" fill="none" stroke="#7a5a3c" stroke-width="9" stroke-linecap="round"/>
  <path d="M-14 12 C-10 -10 -6 -30 -2 -50 L6 -50 C10 -30 14 -10 18 12 Z" fill="#7a5a3c"/>`;
    for (let i = 0; i < 22; i++) {
      const a = R() * Math.PI * 2, r = 40 + R() * 70;
      const x = Math.cos(a) * r * 1.25, y = -86 + Math.sin(a) * r * 0.55;
      s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(28 + R() * 22)}" fill="${R() < 0.5 ? '#a8d98a' : '#c9e89a'}"/>`;
    }
    for (let i = 0; i < 26; i++) {
      const a = R() * Math.PI * 2, r = R() * 110;
      s += `<circle class="tol-fruit" style="animation-delay:${f(R() * 4)}s" cx="${f(Math.cos(a) * r * 1.2)}" cy="${f(-86 + Math.sin(a) * r * 0.55)}" r="${f(3 + R() * 3)}" fill="#ffd34d"/>`;
    }
    s += `</g>
<path d="M0 640 C160 580 300 585 430 615 C560 645 640 600 760 590 C900 580 1020 625 1200 600 V900 H0 Z" fill="url(#mh-mid)"/>`;
    // 둥근 정원수 (뒷줄)
    const trees = [[40, 612, 1.1], [130, 600, 0.9], [330, 606, 0.8], [880, 590, 0.85], [1000, 604, 1], [1110, 598, 1.15], [470, 622, 0.65], [770, 600, 0.7]];
    trees.forEach(([x, y, k]) => {
      s += `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-7" y="-10" width="14" height="40" fill="#6b4a33"/>`;
      s += `<circle cx="0" cy="-48" r="46" fill="#3f8f5a"/><circle cx="-26" cy="-30" r="30" fill="#4b9c63"/><circle cx="24" cy="-34" r="32" fill="#46955e"/>`;
      for (let i = 0; i < 7; i++) s += `<circle cx="${f(-38 + R() * 76)}" cy="${f(-80 + R() * 64)}" r="${f(4 + R() * 3)}" fill="${R() < 0.6 ? '#ffb3c9' : '#ffffff'}"/>`;
      s += `</g>`;
    });
    // 장미 아치 (왼쪽) · 돌기둥 (오른쪽)
    s += `<g transform="translate(70 640)">
  <path d="M0 80 V0 C0 -70 120 -70 120 0 V80" fill="none" stroke="#7a5a3c" stroke-width="12"/>
  <path d="M0 80 V0 C0 -70 120 -70 120 0 V80" fill="none" stroke="#3f8f4a" stroke-width="6" stroke-dasharray="14 10"/>`;
    for (let i = 0; i < 14; i++) {
      const t = i / 13, a = Math.PI * (1 - t);
      const x = 60 + Math.cos(a) * 60, y = -Math.sin(a) * 52 + (t < 0.08 || t > 0.92 ? 40 : 0);
      s += `<circle cx="${f(x)}" cy="${f(y)}" r="7" fill="${i % 3 ? '#ff6f9c' : '#ffd1dc'}" stroke="#b03a64" stroke-width="1.5"/>`;
    }
    s += `</g>
<g transform="translate(1060 600)" stroke="#8c8aa0" stroke-width="2">
  <rect x="0" y="0" width="34" height="130" fill="#d9d6e6"/><rect x="-6" y="-12" width="46" height="14" fill="#e8e5f2"/>
  <rect x="70" y="30" width="34" height="100" fill="#d9d6e6"/><rect x="64" y="18" width="46" height="14" fill="#e8e5f2"/>
  <path d="M6 10 C20 40 0 70 14 110 M78 40 C92 70 74 90 86 120" fill="none" stroke="#3f8f4a" stroke-width="5"/>
</g>
<path d="M0 700 C250 670 450 668 600 672 C760 676 950 670 1200 700 V900 H0 Z" fill="url(#mh-near)"/>
<path d="M520 900 C556 830 600 760 628 676 L652 676 C660 760 720 830 760 900 Z" fill="url(#mh-path)"/>`;
    for (let i = 0; i < 16; i++) {
      const t = i / 15, y = 690 + t * 200, half = 14 + t * 110;
      const cx = 640 + Math.sin(t * 3) * 6;
      s += `<ellipse cx="${f(cx - half * 0.45 + R() * half * 0.9)}" cy="${f(y)}" rx="${f(5 + t * 14)}" ry="${f(2.5 + t * 6)}" fill="#cbb07c" opacity=".7"/>`;
    }
    // 들꽃
    const petal = ['#ff8fb1', '#fff1a8', '#ffffff', '#c7a8ff', '#ffb36b'];
    for (let i = 0; i < 90; i++) {
      const x = R() * 1200, y = 690 + R() * 210;
      if (x > 520 && x < 760 && y > 700) continue;
      const r = 3 + (y - 680) / 60 + R() * 2;
      s += `<g transform="translate(${f(x)} ${f(y)})"><path d="M0 0 V${f(r * 2.2)}" stroke="#3e7a3a" stroke-width="1.6"/><circle r="${f(r)}" fill="${petal[i % petal.length]}"/><circle r="${f(r * 0.38)}" fill="#ffd34d"/></g>`;
    }
    // 빛나는 버섯
    [[180, 800], [215, 812], [990, 790], [1020, 806]].forEach(([x, y]) => {
      s += `<g class="g-shroom" transform="translate(${x} ${y})"><rect x="-4" y="0" width="8" height="18" rx="3" fill="#fff3e0"/><path d="M-18 2 C-16 -16 16 -16 18 2 Z" fill="#7fd7ff"/><circle cx="-6" cy="-6" r="2.5" fill="#fff"/><circle cx="6" cy="-3" r="2" fill="#fff"/></g>`;
    });
    // 앞쪽 덤불 (양쪽 모서리)
    s += `<g fill="#2f7a3f">
  <circle cx="-20" cy="880" r="120"/><circle cx="90" cy="900" r="80"/><circle cx="1220" cy="870" r="130"/><circle cx="1110" cy="905" r="80"/>
</g><g fill="#3f8f4a"><circle cx="20" cy="840" r="60"/><circle cx="1180" cy="836" r="64"/></g>`;
    for (let i = 0; i < 16; i++) {
      const left = i < 8;
      const x = left ? R() * 170 - 20 : 1040 + R() * 180, y = 790 + R() * 100;
      s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(5 + R() * 4)}" fill="${petal[i % 3]}" stroke="#2b2140" stroke-width="1.2"/>`;
    }
    s += `</svg>`;
    return s;
  }

  window.MANEHANA_ART = { KNIGHT, MONSTERS, LURKER, BUSH, monsterSVG, buildGarden };
})();
