/* BWR008 — векторні ілюстрації одягу (замість фото, доки немає зйомки). */
window.BWR = window.BWR || {};

(function () {
  const tones = {
    black: { fill: '#161616', line: '#000000', detail: 'rgba(255,255,255,.14)', label: '#d7141a', print: '#f6f6f3' },
    white: { fill: '#fbfbf8', line: '#c9c9c3', detail: 'rgba(0,0,0,.12)',       label: '#d7141a', print: '#111111' },
    red:   { fill: '#d7141a', line: '#8e0c10', detail: 'rgba(0,0,0,.18)',       label: '#f6f6f3', print: '#111111' }
  };

  const shapes = {
    tee: (t) => `
      <path d="M72 42 L102 30 Q120 46 138 30 L168 42 L206 78 L182 104 L166 92 L166 208 L74 208 L74 92 L58 104 L34 78 Z" fill="${t.fill}" stroke="${t.line}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M102 30 Q120 46 138 30" fill="none" stroke="${t.detail}" stroke-width="5"/>
      <path d="M74 92 L74 208 M166 92 L166 208" stroke="${t.detail}" stroke-width="1.5"/>
      <text x="120" y="96" text-anchor="middle" font-family="Unbounded, Arial Black, sans-serif" font-size="13" font-weight="800" fill="${t.print}" letter-spacing="1">BWR008</text>
      <rect x="158" y="190" width="8" height="12" fill="${t.label}"/>`,

    longsleeve: (t) => `
      <path d="M74 42 L102 30 Q120 46 138 30 L166 42 L190 72 L214 178 L190 186 L166 98 L166 208 L74 208 L74 98 L50 186 L26 178 L50 72 Z" fill="${t.fill}" stroke="${t.line}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M102 30 Q120 46 138 30" fill="none" stroke="${t.detail}" stroke-width="5"/>
      <path d="M27 172 L50 180 M213 172 L190 180" stroke="${t.detail}" stroke-width="6"/>
      <text x="120" y="92" text-anchor="middle" font-family="Unbounded, Arial Black, sans-serif" font-size="9" font-weight="800" fill="${t.print}" letter-spacing="1">BWR008</text>
      <rect x="158" y="190" width="8" height="12" fill="${t.label}"/>`,

    hoodie: (t) => `
      <path d="M70 48 L96 38 L144 38 L170 48 L194 78 L216 182 L192 190 L168 104 L168 210 L72 210 L72 104 L48 190 L24 182 L46 78 Z" fill="${t.fill}" stroke="${t.line}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M92 44 Q92 10 120 10 Q148 10 148 44 Q140 64 120 66 Q100 64 92 44 Z" fill="${t.fill}" stroke="${t.line}" stroke-width="2"/>
      <path d="M100 44 Q120 58 140 44" fill="none" stroke="${t.detail}" stroke-width="3"/>
      <path d="M112 56 L110 92 M128 56 L130 92" stroke="${t.print}" stroke-width="2" stroke-linecap="round"/>
      <path d="M90 150 L150 150 L160 188 L80 188 Z" fill="none" stroke="${t.detail}" stroke-width="2.5"/>
      <path d="M25 176 L48 184 M215 176 L192 184 M72 200 L168 200" stroke="${t.detail}" stroke-width="6"/>
      <text x="120" y="122" text-anchor="middle" font-family="Unbounded, Arial Black, sans-serif" font-size="15" font-weight="800" fill="${t.print}" letter-spacing="1">BWR</text>
      <rect x="160" y="186" width="8" height="12" fill="${t.label}"/>`,

    bomber: (t) => `
      <path d="M68 46 L98 34 L142 34 L172 46 L196 80 L216 178 L190 186 L168 108 L168 204 L72 204 L72 108 L50 186 L24 178 L44 80 Z" fill="${t.fill}" stroke="${t.line}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M98 34 Q120 52 142 34" fill="none" stroke="${t.detail}" stroke-width="8"/>
      <path d="M120 46 L120 204" stroke="${t.detail}" stroke-width="2.5"/>
      <path d="M120 46 L120 204" stroke="${t.print}" stroke-width="1" stroke-dasharray="2 3" opacity=".6"/>
      <path d="M72 194 L168 194" stroke="${t.detail}" stroke-width="12"/>
      <path d="M26 172 L50 180 M214 172 L190 180" stroke="${t.detail}" stroke-width="7"/>
      <path d="M84 140 L104 132 M156 140 L136 132" stroke="${t.detail}" stroke-width="3" stroke-linecap="round"/>
      <rect x="44" y="86" width="16" height="6" fill="${t.label}" transform="rotate(12 52 89)"/>
      <text x="146" y="80" text-anchor="middle" font-family="Unbounded, Arial Black, sans-serif" font-size="8" font-weight="800" fill="${t.print}">008</text>`,

    pants: (t) => `
      <path d="M78 26 L162 26 L174 214 L132 214 L120 92 L108 214 L66 214 Z" fill="${t.fill}" stroke="${t.line}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M78 38 L162 38" stroke="${t.detail}" stroke-width="10"/>
      <path d="M100 30 L100 46 M140 30 L140 46" stroke="${t.print}" stroke-width="1.5" opacity=".5"/>
      <rect x="70" y="112" width="28" height="34" rx="2" fill="none" stroke="${t.detail}" stroke-width="2.5"/>
      <rect x="142" y="112" width="28" height="34" rx="2" fill="none" stroke="${t.detail}" stroke-width="2.5"/>
      <path d="M68 204 L108 204 M132 204 L172 204" stroke="${t.detail}" stroke-width="5"/>
      <rect x="150" y="52" width="8" height="12" fill="${t.label}"/>`,

    cap: (t) => `
      <path d="M52 142 Q50 66 122 62 Q190 64 188 142 Z" fill="${t.fill}" stroke="${t.line}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M52 142 Q120 124 218 148 Q206 170 160 166 Q104 158 52 156 Z" fill="${t.fill}" stroke="${t.line}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M120 64 Q104 100 100 140 M122 64 Q148 100 150 138" fill="none" stroke="${t.detail}" stroke-width="2"/>
      <circle cx="121" cy="63" r="5" fill="${t.fill}" stroke="${t.line}" stroke-width="2"/>
      <text x="124" y="120" text-anchor="middle" font-family="Unbounded, Arial Black, sans-serif" font-size="14" font-weight="800" fill="${t.print}" letter-spacing="1">BWR008</text>
      <rect x="66" y="128" width="10" height="7" fill="${t.label}"/>`,

    tote: (t) => `
      <path d="M92 96 Q90 34 120 34 Q150 34 148 96" fill="none" stroke="${t.line}" stroke-width="9" stroke-linecap="round"/>
      <path d="M92 96 Q90 34 120 34 Q150 34 148 96" fill="none" stroke="${t.fill}" stroke-width="5" stroke-linecap="round"/>
      <path d="M62 92 L178 92 L190 214 L50 214 Z" fill="${t.fill}" stroke="${t.line}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M62 102 L178 102" stroke="${t.detail}" stroke-width="2"/>
      <text x="120" y="160" text-anchor="middle" font-family="Unbounded, Arial Black, sans-serif" font-size="20" font-weight="800" fill="${t.print}" letter-spacing="1">BWR</text>
      <text x="120" y="184" text-anchor="middle" font-family="Unbounded, Arial Black, sans-serif" font-size="20" font-weight="800" fill="${t.label}" letter-spacing="1">008</text>`
  };

  BWR.garmentSVG = function (type, color, opts) {
    const t = tones[color] || tones.black;
    const draw = shapes[type] || shapes.tee;
    const label = (opts && opts.label) || '';
    return `<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${draw(t)}</svg>`;
  };
})();
