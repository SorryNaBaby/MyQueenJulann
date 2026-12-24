/* Usage: <script src="bouquet.js"></script>  <flower-bouquet tag="For Someone"></flower-bouquet> */
(() => {
  const rot = (n, f) =>
    Array.from({ length: n }, (_, i) => f(i, (i * 360) / n)).join("");
  const seeds = () => {
    let s = "";
    for (let k = 1; k < 53; k++) {
      const r = 1.95 * Math.sqrt(k),
        t = k * 2.39996;
      if (r < 14.3)
        s += `<circle cx="${(r * Math.cos(t)).toFixed(1)}" cy="${(r * Math.sin(t)).toFixed(1)}" r="1" fill="#3d2211"/>`;
    }
    return s;
  };
  const fmn = (x, y, s, i) =>
    `<g transform="translate(${x} ${y}) scale(${s})">` +
    rot(
      5,
      (j, a) =>
        `<g transform="rotate(${a})"><circle class="petal puff" style="--i:${i + j}" cy="-6" r="4.8" fill="#8ec5ff" stroke="#5f9fe6" stroke-width=".6"/></g>`,
    ) +
    `<circle r="2.4" fill="#ffd95e"/></g>`;
  const bud = (x, y, r, i, c) =>
    `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse class="petal puff" style="--i:${i}" rx="2.6" ry="3.9" fill="${c}"/></g>`;

  // Every head is drawn around (0,0), the point where its stem ends.
  const HEADS = {
    daisy: () =>
      rot(
        14,
        (i, a) =>
          `<g transform="rotate(${a})"><ellipse class="petal" style="--i:${i}" cy="-16.5" rx="5" ry="11.5" fill="#fff" stroke="#f2c6d8" stroke-width=".8"/></g>`,
      ) +
      `<circle r="7.2" fill="#ffc933"/><circle cx="-2" cy="-2" r="2.4" fill="#ffe27f"/>`,
    tulip: () =>
      `<path class="petal" style="--i:0" d="M-1 0 C-14 -1 -17 -16 -13 -31 C-8 -27 -4 -21 -1 -12Z" fill="#ff6f86"/>` +
      `<path class="petal" style="--i:1" d="M1 0 C14 -1 17 -16 13 -31 C8 -27 4 -21 1 -12Z" fill="#ff6f86"/>` +
      `<path class="petal" style="--i:2" d="M0 2 C-10 1 -12 -14 -3 -34 C-1 -36 1 -36 3 -34 C12 -14 10 1 0 2Z" fill="#ff9bad"/>` +
      `<path d="M-3.5 -9 C-4.5 -17 -2.5 -25 -.5 -30" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/>`,
    sunflower: () =>
      rot(
        18,
        (i, a) =>
          `<g transform="rotate(${a})"><ellipse class="petal" style="--i:${i}" cy="-25" rx="5.4" ry="11" fill="#ffc41f"/></g>`,
      ) +
      rot(
        18,
        (i, a) =>
          `<g transform="rotate(${a + 10})"><ellipse class="petal" style="--i:${i}" cy="-20" rx="4.8" ry="9" fill="#ffa800"/></g>`,
      ) +
      `<circle r="16" fill="#6b3d1f"/>${seeds()}`,
    rose: () =>
      `<circle r="21" fill="#d93a6c"/>` +
      rot(
        5,
        (i, a) =>
          `<g transform="rotate(${a})"><circle class="petal puff" style="--i:${i}" cy="-13" r="10.5" fill="#ee5d8a" stroke="#c52f60" stroke-width=".8"/></g>`,
      ) +
      rot(
        5,
        (i, a) =>
          `<g transform="rotate(${a + 36})"><circle class="petal puff" style="--i:${i + 5}" cy="-7" r="8" fill="#f58aa9" stroke="#d94672" stroke-width=".7"/></g>`,
      ) +
      `<path d="M0 -1 a2.4 2.4 0 1 1 2.4 2.4 a4.4 4.4 0 1 1 -4.4 -4.4 a6.4 6.4 0 0 1 6.4 6.4" fill="none" stroke="#c52f60" stroke-width="1.1" stroke-linecap="round"/>`,
    lavender: () => {
      const cols = ["#8f6fd6", "#9d7fe0", "#a98ae8", "#b79af0", "#c4a9f4"];
      let s = "";
      for (let k = 0; k < 10; k++) {
        const y = -4 - k * 5,
          w = 3.4 - k * 0.12,
          c = cols[k >> 1];
        s += bud(-w, y, -24, k, c) + bud(w, y, 24, k, c);
      }
      return s + bud(0, -56, 0, 10, "#d3bff8");
    },
    forgetmenot: () =>
      fmn(-10, 4, 1, 0) + fmn(9, -3, 0.9, 3) + fmn(-1, -16, 0.8, 6),
  };

  // Listed in the order the seed packets appear. x and y are where each stem ends.
  const FLOWERS = [
    {
      key: "daisy",
      name: "Daisy",
      mean: "loyal love",
      fc: "#ffd24a",
      x: 104,
      y: 104,
      s: 0.95,
      w: 3.2,
      sw: 1.5,
      sd: 5.1,
      leaves: 2,
      sp: 0,
      tilt: -6,
      vb: "-27 -29 54 54",
      text: 'Loyal love. I\'d pull petals all day, but this daisy is rigged: every single one says "loves you."',
    },
    {
      key: "tulip",
      name: "Tulip",
      mean: "perfect love",
      fc: "#ff8fa3",
      x: 74,
      y: 178,
      s: 1,
      w: 3.2,
      sw: 1.9,
      sd: 4.6,
      leaves: 1,
      sp: -18,
      tilt: 4,
      vb: "-20 -40 40 46",
      text: "Perfect love. I won't claim to be perfect, but I'm extremely committed. Flowers on bad days, good days, and Tuesdays.",
    },
    {
      key: "sunflower",
      name: "Sunflower",
      mean: "adoration",
      fc: "#ffb300",
      x: 160,
      y: 64,
      s: 0.82,
      w: 4.4,
      sw: 1.0,
      sd: 5.8,
      leaves: 2,
      sp: 0,
      tilt: 0,
      vb: "-38 -38 76 76",
      text: "Adoration. Sunflowers spend all day turning toward the sun. I do the same around you, with much less dignity.",
    },
    {
      key: "rose",
      name: "Rose",
      mean: "love",
      fc: "#ee5d8a",
      x: 216,
      y: 108,
      s: 0.9,
      w: 3.2,
      sw: 1.7,
      sd: 4.9,
      leaves: 2,
      sp: 0,
      tilt: 8,
      vb: "-24 -24 48 48",
      text: "Love, the classic one. I removed every thorn myself, so if my thumbs look rough, that's why.",
    },
    {
      key: "lavender",
      name: "Lavender",
      mean: "devotion, calm",
      fc: "#a98ae8",
      x: 181,
      y: 158,
      s: 0.95,
      w: 2.8,
      sw: 2.1,
      sd: 4.2,
      leaves: 1,
      sp: -26,
      tilt: 3,
      vb: "-14 -62 28 68",
      text: "Devotion, and calm. You're the one person who makes my very loud brain go quiet.",
    },
    {
      key: "forgetmenot",
      name: "Forget-me-not",
      mean: "true love",
      fc: "#8ec5ff",
      x: 243,
      y: 170,
      s: 1.05,
      w: 2.8,
      sw: 2.0,
      sd: 4.4,
      leaves: 1,
      sp: 0,
      tilt: -4,
      vb: "-24 -32 48 48",
      text: "True love. I know you'd never forget me, but I packed backup flowers anyway.",
    },
  ];
  const DRAW = [2, 0, 3, 4, 1, 5]; // back to front

  const B = { x: 160, y: 248 };
  const bez = (c, e, t) => {
    const u = 1 - t;
    return {
      x: u * u * B.x + 2 * u * t * c.x + t * t * e.x,
      y: u * u * B.y + 2 * u * t * c.y + t * t * e.y,
    };
  };
  const tan = (c, e, t) => ({
    x: 2 * (1 - t) * (c.x - B.x) + 2 * t * (e.x - c.x),
    y: 2 * (1 - t) * (c.y - B.y) + 2 * t * (e.y - c.y),
  });
  const SPARK =
    "M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6Z";

  const flowerSVG = (f, i) => {
    const c = {
        x: B.x + (f.x - B.x) * 0.12,
        y: B.y + (f.y - B.y) * 0.62,
      },
      e = { x: f.x, y: f.y };
    let leaves = "";
    for (let j = 0; j < f.leaves; j++) {
      const t = j ? 0.68 : 0.42,
        p = bez(c, e, t),
        d = tan(c, e, t);
      const a = Math.atan2(d.y, d.x) * 57.2958 + (j % 2 ? 58 : -58);
      leaves += `<g transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${a.toFixed(0)})"><path class="leaf" style="--k:${j}" d="M0 0 C6 -7 20 -7 28 0 C20 7 6 7 0 0Z"/></g>`;
    }
    const sparks = [
      [-30, -26],
      [32, -16],
      [4, -42],
    ]
      .map(
        ([dx, dy], k) =>
          `<g transform="translate(${f.x + dx} ${f.y + dy + f.sp})"><path class="spark" style="--k:${k}" d="${SPARK}"/></g>`,
      )
      .join("");
    return (
      `<g class="flower" id="fl-${i}"><g class="sway" style="--sw:${f.sw}deg;--sd:${f.sd}s;--dl:-${(i * 0.9).toFixed(1)}s">` +
      `<path class="stem" pathLength="1" style="stroke-width:${f.w}" d="M${B.x} ${B.y} Q${c.x.toFixed(1)} ${c.y.toFixed(1)} ${e.x} ${e.y}"/>` +
      leaves +
      `<g class="pop" style="transform-origin:${f.x}px ${f.y}px"><g transform="translate(${f.x} ${f.y}) rotate(${f.tilt}) scale(${f.s})">${HEADS[f.key]()}</g></g>` +
      sparks +
      `</g></g>`
    );
  };

  const CSS = `:host { display: block; position: relative; width: 100%; max-width: 440px; margin-inline: auto; aspect-ratio: 320 / 340; }
      :host {
        --sky-1: #fde6f0;
        --sky-2: #efe7fb;
        --sky-3: #def2d3;
        --ink: #4b2a47;
        --ink-soft: #7d5c7a;
        --card: rgba(255, 255, 255, 0.68);
        --card-line: #f2cadc;
        --packet: #fffafc;
        --rose: #c92e66;
        --on-rose: #ffffff;
        --heart: #ee4f86;
        --leaf: #5aa86b;
        --leaf-dark: #2f7a49;
        --vase: #b9e3ea;
        --vase-dot: #e6f6f9;
        --vase-edge: #8cc7d3;
        --ribbon: #ff8fb5;
        --ribbon-dark: #e5638f;
        --glow: rgba(255, 255, 255, 0.7);
        --floor: rgba(75, 42, 71, 0.14);
        --butter: #ffd24a;
        --fly-op: 0;
        --paper: #fffafc;
        --paper-ink: #4b2a47;
        --paper-soft: #80607d;
        --paper-line: #f4d3e2;
        --font-head: "Fredoka", "Trebuchet MS", system-ui, sans-serif;
        --font-hand: "Caveat", "Segoe Print", "Bradley Hand", cursive;
        --font-body: "Nunito", "Segoe UI", system-ui, sans-serif;
      }
      @media (prefers-color-scheme: dark) { :host {
          --sky-1: #1c1433;
          --sky-2: #2a2050;
          --sky-3: #16302c;
          --ink: #f8e8f3;
          --ink-soft: #cfb3cb;
          --card: rgba(255, 255, 255, 0.07);
          --card-line: rgba(255, 255, 255, 0.16);
          --packet: #2d2354;
          --rose: #ff8fb8;
          --on-rose: #3a0f2a;
          --heart: #ff7aa8;
          --leaf: #62b374;
          --leaf-dark: #6cc487;
          --vase: #6fb5c2;
          --vase-dot: #a5dbe5;
          --vase-edge: #4f95a3;
          --ribbon: #ff9ec0;
          --ribbon-dark: #f0709f;
          --glow: rgba(255, 170, 220, 0.14);
          --floor: rgba(0, 0, 0, 0.35);
          --fly-op: 1;
          color-scheme: dark;
        } }
      svg { width: 100%; height: 100%; overflow: visible; }
      /* Flower growth */
      .sway {
        transform-origin: 160px 246px;
        animation: sway var(--sd, 5s) ease-in-out var(--dl, 0s) infinite
          alternate;
      }
      @keyframes sway {
        from {
          rotate: calc(var(--sw, 3.6deg) * -1);
        }
        to {
          rotate: var(--sw, 1.6deg);
        }
      }
      .stem {
        fill: none;
        stroke: var(--leaf-dark);
        stroke-width: 3.4;
        stroke-linecap: round;
        stroke-dasharray: 1;
        stroke-dashoffset: 1;
      }
      .leaf {
        fill: var(--leaf);
        scale: 0;
        transform-box: fill-box;
        transform-origin: 0% 50%;
      }
      .pop {
        scale: 0;
      }
      .petal {
        transform-box: fill-box;
        transform-origin: 50% 100%;
      }
      .petal.puff {
        transform-origin: 50% 50%;
      }
      .spark {
        fill: var(--butter);
        scale: 0;
        transform-box: fill-box;
        transform-origin: center;
      }
      .flower.grow .stem {
        animation: draw 0.9s ease-out forwards;
      }
      .flower.grow .leaf {
        animation: leafpop 0.5s cubic-bezier(0.3, 1.6, 0.5, 1) forwards;
        animation-delay: calc(0.35s + var(--k) * 0.18s);
      }
      .flower.grow .pop {
        animation: headpop 0.7s cubic-bezier(0.3, 1.6, 0.5, 1) 0.8s forwards;
      }
      .flower.grow .petal {
        animation: unfold 0.55s cubic-bezier(0.3, 1.5, 0.5, 1) both;
        animation-delay: calc(0.95s + var(--i, 0) * 35ms);
      }
      .flower.grow .spark {
        animation: twinkle 1.1s ease-out forwards;
        animation-delay: calc(1.3s + var(--k) * 0.15s);
      }
      @keyframes draw {
        to {
          stroke-dashoffset: 0;
        }
      }
      @keyframes leafpop {
        to {
          scale: 1;
        }
      }
      @keyframes headpop {
        0% {
          scale: 0;
          rotate: -40deg;
        }
        100% {
          scale: 1;
          rotate: 0deg;
        }
      }
      @keyframes unfold {
        from {
          scale: 0;
        }
        to {
          scale: 1;
        }
      }
      @keyframes twinkle {
        0% {
          scale: 0;
          rotate: 0deg;
        }
        40% {
          scale: 1.2;
        }
        100% {
          scale: 0;
          rotate: 90deg;
        }
      }
    /* Vase, ribbon, tag */
      .glow {
        fill: url(#glowGrad);
        transform-box: fill-box;
        transform-origin: center;
        animation: breathe 7s ease-in-out infinite alternate;
      }
      @keyframes breathe {
        from {
          scale: 1;
        }
        to {
          scale: 1.07;
        }
      }
      .ribbon,
      .tagwrap {
        scale: 0;
      }
      .tied .ribbon {
        animation: tie 0.7s cubic-bezier(0.3, 1.7, 0.5, 1) forwards;
        transform-box: fill-box;
        transform-origin: center;
      }
      .tagwrap {
        transform-origin: 190px 262px;
      }
      .tied .tagwrap {
        animation:
          tie 0.6s cubic-bezier(0.3, 1.7, 0.5, 1) 0.4s forwards,
          swing 3.2s ease-in-out 1.2s infinite alternate;
      }
      @keyframes tie {
        from {
          scale: 0;
        }
        to {
          scale: 1;
        }
      }
      @keyframes swing {
        from {
          rotate: -7deg;
        }
        to {
          rotate: 7deg;
        }
      }

      
      @media (prefers-reduced-motion: reduce) {
        * { animation-duration: 0.01ms !important; animation-delay: 0s !important; animation-iteration-count: 1 !important; }
      }`;
  const SVG = `<svg
          
          viewBox="0 0 320 340"
          role="img"
          aria-label="A bouquet of flowers in a vase"
        >
          <defs>
            <radialGradient id="glowGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0" style="stop-color: var(--glow)" />
              <stop
                offset="1"
                style="stop-color: var(--glow); stop-opacity: 0"
              />
            </radialGradient>
          </defs>
          <circle class="glow" cx="160" cy="150" r="150" />
          <ellipse
            cx="160"
            cy="328"
            rx="80"
            ry="8"
            style="fill: var(--floor)"
          />
          <ellipse
            cx="160"
            cy="238"
            rx="32"
            ry="7"
            style="fill: var(--vase-edge)"
          />
          <g id="bouquet"></g>
          <g class="vase">
            <path
              d="M128 238 Q160 249 192 238 C202 262 216 282 211 305 Q208 327 160 327 Q112 327 109 305 C104 282 118 262 128 238 Z"
              style="fill: var(--vase); stroke: var(--vase-edge)"
              stroke-width="2"
              stroke-linejoin="round"
            />
            <path
              d="M122 268 C118 284 118 298 121 312"
              fill="none"
              stroke="#fff"
              stroke-opacity="0.5"
              stroke-width="5"
              stroke-linecap="round"
            />
            <circle cx="141" cy="287" r="3.2" style="fill: var(--vase-dot)" />
            <circle cx="160" cy="291" r="3.2" style="fill: var(--vase-dot)" />
            <circle cx="179" cy="287" r="3.2" style="fill: var(--vase-dot)" />
            <path
              d="M160 319 C150 311 146 305 150 301 C153 298 158 299 160 303 C162 299 167 298 170 301 C174 305 170 311 160 319Z"
              style="fill: var(--ribbon)"
            />
          </g>
          <g class="ribbon">
            <path
              d="M123 253 Q160 266 197 253 L198 262 Q160 275 122 262 Z"
              style="fill: var(--ribbon)"
            />
            <path
              d="M160 267 C140 250 128 262 138 273 C146 279 156 271 160 267Z"
              style="fill: var(--ribbon); stroke: var(--ribbon-dark)"
              stroke-width="1"
            />
            <path
              d="M160 267 C180 250 192 262 182 273 C174 279 164 271 160 267Z"
              style="fill: var(--ribbon); stroke: var(--ribbon-dark)"
              stroke-width="1"
            />
            <path
              d="M157 270 C152 280 148 288 144 295 L152 292 L155 299 C158 289 160 281 161 272Z"
              style="fill: var(--ribbon-dark)"
            />
            <path
              d="M163 270 C168 280 172 288 176 295 L168 292 L165 299 C162 289 160 281 159 272Z"
              style="fill: var(--ribbon-dark)"
            />
            <circle cx="160" cy="267" r="5" style="fill: var(--ribbon-dark)" />
          </g>
          <g class="tagwrap">
            <path
              d="M190 262 Q198 270 206 281"
              fill="none"
              style="stroke: var(--ribbon-dark)"
              stroke-width="1.4"
            />
            <g transform="translate(206 281) rotate(8)">
              <rect
                x="-8"
                y="0"
                width="84"
                height="27"
                rx="6"
                style="fill: var(--packet); stroke: var(--ribbon-dark)"
                stroke-width="1.4"
              />
              <circle cx="-1" cy="6" r="2" style="fill: var(--ribbon-dark)" />
              <text
                x="34"
                y="19"
                text-anchor="middle"
                style="font: 700 15px var(--font-hand); fill: var(--ink)"
              ></text>
            </g>
          </g>
          
        </svg>`;

  customElements.define(
    "flower-bouquet",
    class extends HTMLElement {
      connectedCallback() {
        if (this.shadowRoot) return;
        const root = this.attachShadow({ mode: "open" }); // keeps styles from clashing with your site
        root.innerHTML = `<style>${CSS}</style>${SVG}`;
        root.querySelector("#bouquet").innerHTML = DRAW.map((i) =>
          flowerSVG(FLOWERS[i], i),
        ).join("");
        const tag = this.getAttribute("tag");
        if (tag) root.querySelector(".tagwrap text").textContent = tag;
        else root.querySelector(".tagwrap").remove();

        // Grow when scrolled into view, then tie the ribbon.
        new IntersectionObserver(
          ([entry], io) => {
            if (!entry.isIntersecting) return;
            io.disconnect();
            FLOWERS.forEach((_, i) =>
              setTimeout(
                () => root.querySelector("#fl-" + i).classList.add("grow"),
                i * 300,
              ),
            );
            setTimeout(
              () => root.querySelector("svg").classList.add("tied"),
              FLOWERS.length * 300 + 1700,
            );
          },
          { threshold: 0.3 },
        ).observe(this);
      }
    },
  );
})();
