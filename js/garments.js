/* BWR008 — векторні «студійні» зображення речей (тимчасова заміна фотографій).
   Без логотипів: тихий люкс. Об'єм передано градієнтами, строчки — тонкими пунктирами. */
window.BWR = window.BWR || {};

(function () {
  let uid = 0;
  const tones = {
    black: { a: '#2a2827', b: '#141312', c: '#070707', line: 'rgba(255,255,255,.09)', stitch: 'rgba(255,255,255,.16)', hw: '#8c7a5b' },
    white: { a: '#fbfaf7', b: '#ebe8e2', c: '#cfcac1', line: 'rgba(60,50,40,.16)',    stitch: 'rgba(60,50,40,.22)',    hw: '#b59f78' },
    red:   { a: '#8e1d24', b: '#68111a', c: '#3e080d', line: 'rgba(0,0,0,.22)',       stitch: 'rgba(255,220,210,.16)', hw: '#a88b5f' }
  };

  function defs(t, id) {
    return `<defs>
      <linearGradient id="f${id}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="${t.b}"/><stop offset=".38" stop-color="${t.a}"/><stop offset=".62" stop-color="${t.b}"/><stop offset="1" stop-color="${t.c}"/>
      </linearGradient>
      <linearGradient id="v${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".22"/>
      </linearGradient>
      <radialGradient id="s${id}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
    </defs>`;
  }

  // кожна форма отримує: F — заливка, V — вертикальна тінь, t — тони
  const shapes = {
    coat: (F, V, t) => {
      const body = 'M86 40 L106 30 L120 70 L134 30 L154 40 L182 60 L196 160 L210 268 L188 273 L174 168 L176 288 L64 288 L66 168 L52 273 L30 268 L44 160 L58 60 Z';
      return `
      <path d="${body}" fill="${F}"/><path d="${body}" fill="${V}"/>
      <path d="M106 30 L98 52 L114 92 L120 70 Z" fill="${F}" stroke="${t.line}" stroke-width="1"/>
      <path d="M134 30 L142 52 L126 92 L120 70 Z" fill="${F}" stroke="${t.line}" stroke-width="1"/>
      <path d="M126 92 L128 288" stroke="${t.line}" stroke-width="1.4"/>
      <path d="M130 96 L131 284" stroke="${t.stitch}" stroke-width=".8" stroke-dasharray="2 2.5"/>
      <path d="M76 196 L104 192 M164 196 L136 192" stroke="${t.line}" stroke-width="1.6"/>
      <path d="M60 62 Q66 116 66 168 L66 288 M180 62 Q174 116 174 168 L176 288" fill="none" stroke="${t.line}" stroke-width="1.4"/>
      <path d="M48 250 L68 254 M192 250 L172 254" stroke="${t.line}" stroke-width="1"/>`;
    },

    knit: (F, V, t) => {
      const body = 'M82 50 L106 40 Q120 52 134 40 L158 50 L184 70 L202 204 L182 210 L166 120 L166 246 L74 246 L74 120 L58 210 L38 204 L56 70 Z';
      return `
      <path d="${body}" fill="${F}"/><path d="${body}" fill="${V}"/>
      <path d="M106 40 Q120 52 134 40" fill="none" stroke="${t.line}" stroke-width="7"/>
      <path d="M106 40 Q120 52 134 40" fill="none" stroke="${t.stitch}" stroke-width="1" stroke-dasharray="1 2.2" transform="translate(0 3)"/>
      <path d="M74 230 L166 230" stroke="${t.line}" stroke-width="16" stroke-dasharray="1.2 2.4"/>
      <path d="M41 190 L59 196 M199 190 L181 196" stroke="${t.line}" stroke-width="12" stroke-dasharray="1.2 2.4"/>
      <path d="M94 60 Q90 130 96 220 M146 60 Q150 130 144 220" fill="none" stroke="${t.line}" stroke-width="1" opacity=".7"/>`;
    },

    shirt: (F, V, t) => {
      const body = 'M82 52 L106 40 L120 52 L134 40 L158 52 L184 72 L200 208 L180 214 L166 122 L166 256 Q120 266 74 256 L74 122 L60 214 L40 208 L56 72 Z';
      return `
      <path d="${body}" fill="${F}"/><path d="${body}" fill="${V}"/>
      <path d="M106 40 L120 66 L134 40 L130 32 L120 46 L110 32 Z" fill="${F}" stroke="${t.line}" stroke-width="1"/>
      <path d="M104 40 L118 70 L106 74 Z M136 40 L122 70 L134 74 Z" fill="${F}" stroke="${t.line}" stroke-width="1"/>
      <path d="M120 66 L120 262" stroke="${t.line}" stroke-width="1"/>
      <path d="M124 70 L124 260" stroke="${t.stitch}" stroke-width=".7" stroke-dasharray="2 2.5"/>
      ${[96, 128, 160, 192, 224].map((y) => `<circle cx="122" cy="${y}" r="2.1" fill="${t.a}" stroke="${t.line}" stroke-width=".8"/>`).join('')}
      <path d="M86 64 L154 64" stroke="${t.stitch}" stroke-width=".7" stroke-dasharray="2 2.5"/>
      <path d="M42 198 L60 204 M198 198 L180 204" stroke="${t.line}" stroke-width="1"/>`;
    },

    tee: (F, V, t) => {
      const body = 'M80 54 L106 44 Q120 56 134 44 L160 54 L198 88 L176 112 L164 102 L164 250 L76 250 L76 102 L64 112 L42 88 Z';
      return `
      <path d="${body}" fill="${F}"/><path d="${body}" fill="${V}"/>
      <path d="M106 44 Q120 56 134 44" fill="none" stroke="${t.line}" stroke-width="4"/>
      <path d="M76 102 L76 250 M164 102 L164 250" stroke="${t.line}" stroke-width="1"/>
      <path d="M78 242 L162 242" stroke="${t.stitch}" stroke-width=".7" stroke-dasharray="2 2.5"/>
      <path d="M48 94 L68 110 M192 94 L172 110" stroke="${t.stitch}" stroke-width=".7" stroke-dasharray="2 2.5"/>`;
    },

    hoodie: (F, V, t) => {
      const body = 'M76 62 L100 52 L140 52 L164 62 L188 84 L206 214 L186 220 L168 128 L168 254 L72 254 L72 128 L54 220 L34 214 L52 84 Z';
      const hood = 'M94 58 Q92 20 120 20 Q148 20 146 58 Q138 80 120 82 Q102 80 94 58 Z';
      return `
      <path d="${body}" fill="${F}"/><path d="${body}" fill="${V}"/>
      <path d="${hood}" fill="${F}"/><path d="${hood}" fill="${V}"/>
      <path d="M102 58 Q120 74 138 58" fill="none" stroke="${t.line}" stroke-width="3"/>
      <path d="M90 180 L150 180 L158 224 L82 224 Z" fill="none" stroke="${t.line}" stroke-width="1.2"/>
      <path d="M72 240 L168 240 M37 202 L55 208 M203 202 L185 208" stroke="${t.line}" stroke-width="10" stroke-dasharray="1.2 2.4"/>`;
    },

    trousers: (F, V, t) => {
      const body = 'M80 34 L160 34 L172 280 L130 280 L120 112 L110 280 L68 280 Z';
      return `
      <path d="${body}" fill="${F}"/><path d="${body}" fill="${V}"/>
      <path d="M80 46 L160 46" stroke="${t.line}" stroke-width="1"/>
      <path d="M80 40 L160 40" stroke="${t.stitch}" stroke-width=".7" stroke-dasharray="2 2.5"/>
      <path d="M100 46 L96 70 M108 46 L106 64 M140 46 L144 70 M132 46 L134 64" stroke="${t.line}" stroke-width="1"/>
      <path d="M92 70 L89 280 M148 70 L151 280" stroke="${t.line}" stroke-width="1.2"/>
      <path d="M80 60 L90 92 M160 60 L150 92" stroke="${t.line}" stroke-width="1"/>
      <path d="M120 46 L120 106" stroke="${t.line}" stroke-width="1"/>`;
    },

    bag: (F, V, t) => {
      const body = 'M56 120 L184 120 L194 266 L46 266 Z';
      return `
      <path d="M86 122 Q86 58 120 58 Q154 58 154 122" fill="none" stroke="${t.c}" stroke-width="9" stroke-linecap="round"/>
      <path d="M86 122 Q86 58 120 58 Q154 58 154 122" fill="none" stroke="${t.b}" stroke-width="6" stroke-linecap="round"/>
      <path d="${body}" fill="${F}"/><path d="${body}" fill="${V}"/>
      <path d="M58 130 L182 130" stroke="${t.stitch}" stroke-width=".8" stroke-dasharray="2 2.5"/>
      <path d="M52 172 L60 260 M188 172 L180 260" stroke="${t.line}" stroke-width="1"/>
      <rect x="80" y="117" width="10" height="12" rx="2" fill="${t.hw}"/><rect x="150" y="117" width="10" height="12" rx="2" fill="${t.hw}"/>
      <rect x="114" y="142" width="12" height="4" rx="1" fill="${t.hw}" opacity=".9"/>`;
    }
  };

  BWR.garmentSVG = function (type, color, opts) {
    const t = tones[color] || tones.black;
    const id = 'g' + (++uid);
    const draw = shapes[type] || shapes.tee;
    const label = (opts && opts.label) || '';
    const shadow = `<ellipse cx="120" cy="290" rx="74" ry="7" fill="url(#s${id})"/>`;
    return `<svg viewBox="0 0 240 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}"${label ? '' : ' aria-hidden="true"'}>${defs(t, id)}${shadow}${draw(`url(#f${id})`, `url(#v${id})`, t)}</svg>`;
  };
})();
