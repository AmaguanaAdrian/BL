/* ==========================================================================
   Mi negrita — Rosa Generativa Luminosa 3D + Constelación de Recuerdos
   Motor de partículas aditivas a 60 FPS, vórtice de renacimiento, onda
   magnética, 6 recuerdos en órbita 3D y síntesis ambiental con Reverb Real.
   ========================================================================== */

(() => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. Catálogo de los 6 recuerdos integrados
  // --------------------------------------------------------------------------
  const MEMORIES = [
    {
      src: 'fotos/recuerdo-1.jpg',
      thumb: 'fotos/thumb-recuerdo-1.jpg',
      label: 'Recuerdo I',
      caption: '«Un instante contigo basta para iluminar toda mi noche.»'
    },
    {
      src: 'fotos/recuerdo-2.jpg',
      thumb: 'fotos/thumb-recuerdo-2.jpg',
      label: 'Recuerdo II',
      caption: '«Tu sonrisa es el lugar donde siempre encuentro calma.»'
    },
    {
      src: 'fotos/recuerdo-3.jpg',
      thumb: 'fotos/thumb-recuerdo-3.jpg',
      label: 'Recuerdo III',
      caption: '«Incluso sin palabras, tu mirada lo dice todo.»'
    },
    {
      src: 'fotos/recuerdo-4.jpg',
      thumb: 'fotos/thumb-recuerdo-4.jpg',
      label: 'Recuerdo IV',
      caption: '«Cualquier paisaje se vuelve mágico si estás a mi lado.»'
    },
    {
      src: 'fotos/recuerdo-5.jpg',
      thumb: 'fotos/thumb-recuerdo-5.jpg',
      label: 'Recuerdo V',
      caption: '«Donde estés tú, ahí siempre vuelve mi pensamiento.»'
    },
    {
      src: 'fotos/recuerdo-6.jpg',
      thumb: 'fotos/thumb-recuerdo-6.jpg',
      label: 'Recuerdo VI',
      caption: '«En cada silencio, te llevo conmigo, mi negrita.»'
    }
  ];

  // --------------------------------------------------------------------------
  // 2. Paletas luminosas estilo neón cósmico (fieles al primer proyecto)
  // --------------------------------------------------------------------------
  const PALETTES = {
    neonRose: {
      accent: '#ff2e88',
      accentGlow: 'rgba(255, 46, 136, 0.45)',
      accentSoft: 'rgba(255, 46, 136, 0.22)',
      bgCenter: [34, 8, 36],
      bgMid: [11, 5, 22],
      bgEdge: [3, 2, 10],
      petalStops: [
        [130, 12, 66],
        [224, 24, 108],
        [255, 62, 148],
        [255, 138, 194],
        [255, 212, 236],
        [255, 248, 252]
      ],
      stemStops: [
        [14, 118, 86],
        [36, 198, 138],
        [102, 246, 184],
        [206, 255, 232]
      ],
      core: [255, 222, 152],
      firefly: [255, 184, 222]
    },
    violet: {
      accent: '#c084fc',
      accentGlow: 'rgba(192, 132, 252, 0.45)',
      accentSoft: 'rgba(192, 132, 252, 0.22)',
      bgCenter: [28, 12, 48],
      bgMid: [10, 6, 24],
      bgEdge: [3, 2, 10],
      petalStops: [
        [86, 20, 148],
        [148, 46, 226],
        [198, 96, 255],
        [232, 160, 255],
        [248, 214, 255],
        [255, 250, 255]
      ],
      stemStops: [
        [14, 112, 118],
        [40, 192, 188],
        [108, 242, 232],
        [210, 255, 250]
      ],
      core: [186, 242, 255],
      firefly: [232, 180, 255]
    },
    golden: {
      accent: '#fbbf24',
      accentGlow: 'rgba(251, 191, 36, 0.45)',
      accentSoft: 'rgba(251, 191, 36, 0.22)',
      bgCenter: [36, 20, 10],
      bgMid: [14, 8, 12],
      bgEdge: [4, 2, 8],
      petalStops: [
        [140, 52, 12],
        [214, 112, 22],
        [252, 174, 48],
        [255, 218, 116],
        [255, 242, 188],
        [255, 253, 240]
      ],
      stemStops: [
        [34, 114, 58],
        [78, 184, 96],
        [148, 234, 144],
        [220, 255, 206]
      ],
      core: [255, 246, 196],
      firefly: [255, 226, 142]
    },
    sapphire: {
      accent: '#38bdf8',
      accentGlow: 'rgba(56, 189, 248, 0.45)',
      accentSoft: 'rgba(56, 189, 248, 0.22)',
      bgCenter: [10, 24, 48],
      bgMid: [5, 11, 26],
      bgEdge: [2, 4, 10],
      petalStops: [
        [24, 58, 168],
        [44, 114, 240],
        [78, 176, 255],
        [144, 222, 255],
        [212, 244, 255],
        [246, 253, 255]
      ],
      stemStops: [
        [14, 116, 122],
        [38, 194, 196],
        [106, 242, 238],
        [206, 255, 252]
      ],
      core: [224, 248, 255],
      firefly: [152, 228, 255]
    },
    sakura: {
      accent: '#fb7185',
      accentGlow: 'rgba(251, 113, 133, 0.45)',
      accentSoft: 'rgba(251, 113, 133, 0.22)',
      bgCenter: [36, 14, 28],
      bgMid: [14, 6, 18],
      bgEdge: [4, 2, 9],
      petalStops: [
        [156, 36, 74],
        [232, 82, 124],
        [255, 134, 166],
        [255, 186, 208],
        [255, 228, 238],
        [255, 250, 252]
      ],
      stemStops: [
        [26, 118, 78],
        [62, 192, 128],
        [132, 240, 178],
        [214, 255, 228]
      ],
      core: [255, 236, 186],
      firefly: [255, 212, 228]
    }
  };

  const CHARSETS = {
    code: ['{', '}', '<', '>', '/', '*', '+', ';', '=', '(', ')', '0', '1', ':', '·', '~'],
    celestial: ['✦', '✧', '♡', '✿', '⋆', '·', '°', '*', '+', '◦', '∗'],
    binary: ['0', '1', '0', '1', '·', ':', '°', '+', '1', '0'],
    dedication: ['M', 'I', 'N', 'E', 'G', 'R', 'I', 'T', 'A', '♡', '✦']
  };

  // --------------------------------------------------------------------------
  // 3. Utilidades matemáticas y PRNG determinista
  // --------------------------------------------------------------------------
  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };

  function sampleRamp(stops, t) {
    const s = clamp(t, 0, 1) * (stops.length - 1);
    const i = Math.min(stops.length - 2, Math.floor(s));
    const f = s - i;
    return [
      Math.round(lerp(stops[i][0], stops[i + 1][0], f)),
      Math.round(lerp(stops[i][1], stops[i + 1][1], f)),
      Math.round(lerp(stops[i][2], stops[i + 1][2], f))
    ];
  }

  // --------------------------------------------------------------------------
  // 4. Atlas de Sprites Luminosos (renderizado ultra-fluido 60 FPS)
  // --------------------------------------------------------------------------
  class LuminousAtlas {
    constructor() {
      this.canvas = document.createElement('canvas');
      this.ctx = this.canvas.getContext('2d');
      this.cell = 48;
      this.petalRows = 7;
      this.stemRows = 4;
      this.glyphs = [];
    }

    build(palette, glyphs) {
      this.glyphs = glyphs.length ? glyphs : CHARSETS.code;
      const totalRows = this.petalRows + this.stemRows + 2; // +core +orbs
      const totalCols = Math.max(this.glyphs.length, 6);
      const cs = this.cell;
      const half = cs * 0.5;

      this.canvas.width = totalCols * cs;
      this.canvas.height = totalRows * cs;
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const paintRow = (rowIdx, rgb, haloAlpha, blurPx) => {
        const [r, g, b] = rgb;
        for (let c = 0; c < this.glyphs.length; c++) {
          const cx = c * cs + half;
          const cy = rowIdx * cs + half;
          const ch = this.glyphs[c];

          // Halo radial luminoso suave detrás del carácter
          const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, half * 0.94);
          grad.addColorStop(0, `rgba(${r},${g},${b},${haloAlpha})`);
          grad.addColorStop(0.45, `rgba(${r},${g},${b},${haloAlpha * 0.34})`);
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = grad;
          ctx.fillRect(c * cs, rowIdx * cs, cs, cs);

          // Glifo brillante
          ctx.save();
          ctx.font = '600 19px "JetBrains Mono", monospace';
          ctx.shadowColor = `rgba(${r},${g},${b},0.92)`;
          ctx.shadowBlur = blurPx;
          ctx.fillStyle = `rgb(${Math.min(255, r + 35)},${Math.min(255, g + 35)},${Math.min(255, b + 35)})`;
          ctx.fillText(ch, cx, cy + 1);
          ctx.restore();
        }
      };

      for (let i = 0; i < this.petalRows; i++) {
        const t = i / (this.petalRows - 1);
        const rgb = sampleRamp(palette.petalStops, t);
        paintRow(i, rgb, 0.32 + t * 0.44, 6 + t * 7);
      }

      for (let i = 0; i < this.stemRows; i++) {
        const t = i / (this.stemRows - 1);
        const rgb = sampleRamp(palette.stemStops, t);
        paintRow(this.petalRows + i, rgb, 0.28 + t * 0.38, 6 + t * 5);
      }

      const coreRow = this.petalRows + this.stemRows;
      paintRow(coreRow, palette.core, 0.68, 12);

      // Fila de orbes bokeh luminosos (pétalo, destello blanco, núcleo, tallo, luciérnaga, estela)
      const orbRow = coreRow + 1;
      const orbColors = [
        palette.petalStops[2],
        palette.petalStops[5],
        palette.core,
        palette.stemStops[2],
        palette.firefly,
        palette.petalStops[3]
      ];
      for (let c = 0; c < orbColors.length; c++) {
        const [r, g, b] = orbColors[c];
        const cx = c * cs + half;
        const cy = orbRow * cs + half;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, half * 0.96);
        grad.addColorStop(0, 'rgba(255,255,255,0.98)');
        grad.addColorStop(0.22, `rgba(${r},${g},${b},0.85)`);
        grad.addColorStop(0.56, `rgba(${r},${g},${b},0.24)`);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(c * cs, orbRow * cs, cs, cs);
      }
    }
  }

  // --------------------------------------------------------------------------
  // 5. Geometría 3D de la Rosa Luminosa (32 capas en filotaxis áurea 137.5°)
  // --------------------------------------------------------------------------
  const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

  function evalStem(t) {
    const y = -0.08 - t * 2.55;
    const x = Math.sin(t * Math.PI * 1.15) * 0.22 - t * 0.08;
    const z = Math.cos(t * Math.PI * 0.9) * 0.08 - 0.08;
    return { x, y, z };
  }

  function buildLuminousRose(totalCount) {
    const rand = mulberry32(20261126);
    const pts = [];

    const petalBudget = Math.floor(totalCount * 0.70);
    const coreBudget = Math.floor(totalCount * 0.055);
    const calyxBudget = Math.floor(totalCount * 0.05);
    const stemBudget = Math.floor(totalCount * 0.08);
    const leafBudget = totalCount - petalBudget - coreBudget - calyxBudget - stemBudget;

    // A. 32 pétalos luminosos en espiral áurea con bordes ondulados
    const numPetals = 32;
    const weights = [];
    let wSum = 0;
    for (let p = 0; p < numPetals; p++) {
      const lt = p / (numPetals - 1);
      const w = 0.65 + lt * 1.2;
      weights.push(w);
      wSum += w;
    }

    for (let p = 0; p < numPetals; p++) {
      const lt = p / (numPetals - 1);
      const count = Math.max(36, Math.round((weights[p] / wSum) * petalBudget));
      const azim = p * GOLDEN_ANGLE;

      const pHeight = lerp(0.56, 1.44, Math.pow(lt, 0.78));
      const pWidth = lerp(0.32, 1.08, Math.pow(lt, 0.85));
      const baseR = lerp(0.03, 0.30, Math.pow(lt, 1.15));
      const baseY = lerp(0.22, -0.06, Math.pow(lt, 0.88));

      const openTilt = lerp(0.18, 1.36, Math.pow(lt, 0.92));
      const budTilt = lerp(0.06, 0.48, Math.pow(lt, 1.1));
      const curlBack = lerp(0.05, 0.44, Math.pow(lt, 1.1));
      const cupStr = lerp(0.5, 0.25, lt);
      const ruffleAmp = lerp(0.015, 0.062, lt);
      const rufflePhase = rand() * Math.PI * 2;

      for (let i = 0; i < count; i++) {
        const roll = rand();
        let u, v, isRim = false;

        if (roll < 0.36) {
          isRim = true;
          if (rand() < 0.7) {
            u = rand() * 2 - 1;
            v = 0.88 + rand() * 0.12;
          } else {
            u = (rand() < 0.5 ? -1 : 1) * (0.86 + rand() * 0.14);
            v = 0.14 + rand() * 0.86;
          }
        } else if (roll < 0.56) {
          // Nervaduras luminosas
          const vIdx = Math.floor(rand() * 7);
          const veinU = ((vIdx / 6) * 2 - 1) * 0.86;
          v = 0.08 + Math.pow(rand(), 0.75) * 0.9;
          u = clamp(veinU * (0.4 + 0.6 * Math.sqrt(v)) + (rand() - 0.5) * 0.04, -1, 1);
        } else {
          v = Math.pow(rand(), 0.75);
          u = rand() * 2 - 1;
        }

        const widthProf = Math.sin(Math.pow(v, 0.68) * Math.PI * 0.94);
        const topNotch = 1 - 0.08 * Math.exp(-u * u * 16) * smoothstep(0.65, 1.0, v);
        const localW = u * pWidth * widthProf * 0.54;
        const localL = v * pHeight * topNotch;

        const arch = Math.sin(v * Math.PI) * (0.18 + 0.12 * (1 - lt));
        const crossCup = (1 - u * u) * cupStr * (0.28 + 0.72 * Math.sin(v * Math.PI * 0.9));
        const lipRoll = Math.pow(smoothstep(0.54, 1.0, v), 1.8) * curlBack * (0.55 + 0.45 * u * u);
        const wave = Math.sin(u * Math.PI * 2.5 + rufflePhase) * ruffleAmp * smoothstep(0.45, 1.0, v);

        const posAtTilt = (tilt) => {
          const sinT = Math.sin(tilt);
          const cosT = Math.cos(tilt);
          const swirl = (1 - lt) * (u * 0.62 + v * 0.34);
          const rRaw = baseR + localL * sinT + (arch - crossCup * 0.55 + lipRoll + wave) * cosT;
          const yRaw = baseY + localL * cosT - (lipRoll * 0.75 - arch * 0.35 + wave * 0.3) * sinT;
          const wrap = (localW / Math.max(0.24, rRaw + 0.24)) * lerp(1.2, 0.76, lt) + swirl * 0.4;
          const ang = azim + wrap;
          const rFinal = Math.max(0.02, rRaw + Math.abs(localW) * 0.08);
          return { x: Math.cos(ang) * rFinal, y: yRaw, z: Math.sin(ang) * rFinal };
        };

        const o = posAtTilt(openTilt);
        const b = posAtTilt(budTilt);

        const colorT = isRim
          ? clamp(0.66 + v * 0.34, 0.62, 1.0)
          : clamp(0.08 + v * 0.58 + Math.abs(u) * 0.18 + (1 - lt) * 0.12, 0.05, 0.88);

        pts.push({
          ox: o.x, oy: o.y, oz: o.z,
          bx: b.x, by: b.y, bz: b.z,
          kind: 0, // pétalo
          colorT,
          isHighlight: isRim,
          size: isRim ? (0.85 + rand() * 0.45) : (0.68 + rand() * 0.38),
          alpha: isRim ? 0.86 : 0.48,
          phase: rand() * Math.PI * 2,
          glyphSeed: Math.floor(rand() * 999)
        });
      }
    }

    // B. Corazón luminoso dorado/rosa
    for (let i = 0; i < coreBudget; i++) {
      const a = i * GOLDEN_ANGLE;
      const r = Math.pow(rand(), 0.7) * 0.17;
      const y = 0.36 + (rand() - 0.3) * 0.24 - r * 0.45;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      pts.push({
        ox: x, oy: y, oz: z,
        bx: x * 0.55, by: y + 0.08, bz: z * 0.55,
        kind: 2, // núcleo
        colorT: 0.95,
        isHighlight: true,
        size: 0.82 + rand() * 0.58,
        alpha: 0.88,
        phase: rand() * Math.PI * 2,
        glyphSeed: Math.floor(rand() * 999)
      });
    }

    // C. Cáliz y 5 sépalos
    for (let i = 0; i < calyxBudget; i++) {
      const s = i % 5;
      const angBase = (s / 5) * Math.PI * 2 + 0.3;
      const v = Math.pow(rand(), 0.75);
      const u = rand() * 2 - 1;
      const wid = Math.sin(Math.pow(v, 0.55) * Math.PI) * (1 - v * 0.65) * 0.16;
      const rOut = 0.12 + v * 0.52;
      const yDrop = -0.07 + Math.sin(v * Math.PI * 0.85) * 0.08 - v * v * 0.26;
      const ang = angBase + (u * wid) / Math.max(0.16, rOut);
      const x = Math.cos(ang) * rOut;
      const z = Math.sin(ang) * rOut;
      pts.push({
        ox: x, oy: yDrop, oz: z,
        bx: Math.cos(ang) * (0.11 + v * 0.2), by: -0.07 + v * 0.32, bz: Math.sin(ang) * (0.11 + v * 0.2),
        kind: 1, // tallo/verde
        colorT: 0.35 + v * 0.55,
        isHighlight: Math.abs(u) > 0.78,
        size: 0.72 + rand() * 0.32,
        alpha: 0.64,
        phase: rand() * Math.PI * 2,
        glyphSeed: Math.floor(rand() * 999)
      });
    }

    // D. Tallo curvado + espinas
    const thornCount = Math.floor(stemBudget * 0.16);
    const tubeCount = stemBudget - thornCount;
    for (let i = 0; i < tubeCount; i++) {
      const t = rand();
      const c = evalStem(t);
      const ang = rand() * Math.PI * 2;
      const rad = lerp(0.06, 0.044, t);
      const x = c.x + Math.cos(ang) * rad;
      const z = c.z + Math.sin(ang) * rad;
      pts.push({
        ox: x, oy: c.y, oz: z,
        bx: x, by: c.y, bz: z,
        kind: 1,
        colorT: 0.22 + (1 - t) * 0.52,
        isHighlight: Math.cos(ang - 0.7) > 0.6,
        size: 0.72 + rand() * 0.28,
        alpha: 0.62,
        phase: rand() * Math.PI * 2,
        glyphSeed: Math.floor(rand() * 999)
      });
    }

    const thorns = [0.16, 0.30, 0.44, 0.58, 0.72, 0.86];
    for (let i = 0; i < thornCount; i++) {
      const idx = i % thorns.length;
      const c = evalStem(thorns[idx]);
      const dir = idx * 2.2 + 0.5;
      const v = rand();
      const x = c.x + Math.cos(dir) * (0.05 + v * 0.14);
      const y = c.y - v * v * 0.05;
      const z = c.z + Math.sin(dir) * (0.05 + v * 0.14);
      pts.push({
        ox: x, oy: y, oz: z,
        bx: x, by: y, bz: z,
        kind: 1,
        colorT: 0.68 + v * 0.3,
        isHighlight: true,
        size: 0.64 + rand() * 0.24,
        alpha: 0.72,
        phase: rand() * Math.PI * 2,
        glyphSeed: Math.floor(rand() * 999)
      });
    }

    // E. 2 ramas de hojas aserradas luminosas en 3D
    const branches = [
      { t: 0.36, angle: 0.32, scale: 1.04, droop: 0.18 },
      { t: 0.62, angle: Math.PI + 0.42, scale: 0.96, droop: 0.22 }
    ];
    const perBranch = Math.floor(leafBudget / branches.length);
    for (let bIdx = 0; bIdx < branches.length; bIdx++) {
      const br = branches[bIdx];
      const origin = evalStem(br.t);
      const count = bIdx === branches.length - 1 ? leafBudget - perBranch * bIdx : perBranch;
      const leaflets = [
        { offset: 0.32, yaw: 0, len: 0.88 * br.scale, wid: 0.40 * br.scale, pitch: 0.18 },
        { offset: 0.18, yaw: 0.90, len: 0.52 * br.scale, wid: 0.25 * br.scale, pitch: 0.08 },
        { offset: 0.18, yaw: -0.90, len: 0.52 * br.scale, wid: 0.25 * br.scale, pitch: 0.08 }
      ];

      for (let i = 0; i < count; i++) {
        const lfRoll = rand();
        const lf = lfRoll < 0.52 ? leaflets[0] : lfRoll < 0.76 ? leaflets[1] : leaflets[2];
        const isEdge = rand() < 0.38;
        const v = rand();
        const u = isEdge ? (rand() < 0.5 ? -1 : 1) * (0.86 + rand() * 0.14) : (rand() * 2 - 1);

        const shape = Math.sin(Math.pow(v, 0.62) * Math.PI) * (1 - v * 0.18);
        const serr = 1 + 0.09 * Math.sin(v * Math.PI * 14) * smoothstep(0.12, 0.85, v);
        const lx = v * lf.len;
        const lz = u * lf.wid * shape * serr * 0.5;
        const ly = Math.abs(u) * 0.065 + Math.sin(v * Math.PI) * 0.10 - v * v * br.droop;

        const yaw = br.angle + lf.yaw;
        const cosY = Math.cos(yaw);
        const sinY = Math.sin(yaw);
        const px0 = Math.cos(br.angle) * lf.offset;
        const pz0 = Math.sin(br.angle) * lf.offset;
        const py0 = lf.offset * 0.2;

        const wx = origin.x + px0 + lx * cosY - lz * sinY;
        const wy = origin.y + py0 + ly + lx * lf.pitch * 0.4;
        const wz = origin.z + pz0 + lx * sinY + lz * cosY;

        pts.push({
          ox: wx, oy: wy, oz: wz,
          bx: wx, by: wy, bz: wz,
          kind: 1,
          colorT: isEdge ? 0.92 : 0.26 + v * 0.52,
          isHighlight: isEdge,
          size: isEdge ? (0.82 + rand() * 0.3) : (0.68 + rand() * 0.28),
          alpha: isEdge ? 0.8 : 0.52,
          phase: rand() * Math.PI * 2,
          glyphSeed: Math.floor(rand() * 999)
        });
      }
    }

    while (pts.length < totalCount) {
      const a = rand() * Math.PI * 2;
      const r = rand() * 0.16;
      const y = 0.35 + (rand() - 0.5) * 0.2;
      pts.push({
        ox: Math.cos(a) * r, oy: y, oz: Math.sin(a) * r,
        bx: Math.cos(a) * r * 0.6, by: y, bz: Math.sin(a) * r * 0.6,
        kind: 2, colorT: 0.95, isHighlight: true, size: 0.85, alpha: 0.85,
        phase: rand() * Math.PI * 2, glyphSeed: Math.floor(rand() * 999)
      });
    }
    if (pts.length > totalCount) pts.length = totalCount;
    return pts;
  }

  // --------------------------------------------------------------------------
  // 6. Motor de Audio Ambiental Cinematográfico (Reverb Estéreo + Pad + Arpa)
  // --------------------------------------------------------------------------
  class CinematicSoundscape {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.reverb = null;
      this.running = false;
      this.chordTimer = null;
      this.arpTimer = null;
      this.chordIndex = 0;
      this.padNodes = [];
    }

    createImpulseResponse(ctx, seconds = 3.6, decay = 2.6) {
      const rate = ctx.sampleRate;
      const length = Math.floor(rate * seconds);
      const impulse = ctx.createBuffer(2, length, rate);
      for (let ch = 0; ch < 2; ch++) {
        const data = impulse.getChannelData(ch);
        for (let i = 0; i < length; i++) {
          const env = Math.pow(1 - i / length, decay);
          data[i] = (Math.random() * 2 - 1) * env;
        }
      }
      return impulse;
    }

    ensureContext() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.0001;

        // Convolver reverb estéreo cálido
        this.reverb = this.ctx.createConvolver();
        this.reverb.buffer = this.createImpulseResponse(this.ctx, 3.6, 2.5);

        const wetGain = this.ctx.createGain();
        wetGain.gain.value = 0.58;
        const dryGain = this.ctx.createGain();
        dryGain.gain.value = 0.62;

        // Filtro cálido maestro
        this.warmFilter = this.ctx.createBiquadFilter();
        this.warmFilter.type = 'lowpass';
        this.warmFilter.frequency.value = 2600;

        this.warmFilter.connect(dryGain);
        this.warmFilter.connect(this.reverb);
        this.reverb.connect(wetGain);

        dryGain.connect(this.master);
        wetGain.connect(this.master);
        this.master.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return true;
    }

    toggle() {
      if (this.running) {
        this.stop();
        return false;
      }
      this.start();
      return true;
    }

    start() {
      if (!this.ensureContext()) return;
      this.running = true;
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(0.24, now, 1.1);

      // Progresión romántica lenta: Fmaj7 -> Dm9 -> Bbmaj7 -> C9sus4
      const chords = [
        [174.61, 220.0, 261.63, 329.63], // Fmaj7
        [146.83, 220.0, 261.63, 329.63], // Dm9
        [116.54, 174.61, 220.0, 293.66], // Bbmaj7
        [130.81, 196.0, 233.08, 293.66]  // C9sus
      ];

      const playPadChord = () => {
        if (!this.running || !this.ctx) return;
        const t = this.ctx.currentTime;
        const notes = chords[this.chordIndex % chords.length];
        this.chordIndex++;

        notes.forEach((freq, idx) => {
          const osc = this.ctx.createOscillator();
          const osc2 = this.ctx.createOscillator();
          const filter = this.ctx.createBiquadFilter();
          const env = this.ctx.createGain();

          osc.type = 'sine';
          osc2.type = 'triangle';
          osc.frequency.value = freq;
          osc2.frequency.value = freq * 2;
          osc2.detune.value = (idx % 2 === 0 ? 5 : -5);

          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(340, t);
          filter.frequency.linearRampToValueAtTime(760, t + 4.2);
          filter.frequency.linearRampToValueAtTime(320, t + 9.2);

          const peak = idx === 0 ? 0.085 : 0.052;
          env.gain.setValueAtTime(0.0001, t);
          env.gain.linearRampToValueAtTime(peak, t + 2.8);
          env.gain.setValueAtTime(peak, t + 5.8);
          env.gain.exponentialRampToValueAtTime(0.0001, t + 9.8);

          const subGain = this.ctx.createGain();
          subGain.gain.value = 0.28;

          osc.connect(filter);
          osc2.connect(subGain);
          subGain.connect(filter);
          filter.connect(env);
          env.connect(this.warmFilter);

          osc.start(t);
          osc2.start(t);
          osc.stop(t + 10.0);
          osc2.stop(t + 10.0);
        });
      };

      // Arpegios delicados de celesta / arpa en escala pentatónica de Fa mayor
      const melodyScale = [349.23, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
      let step = 0;

      const playCelestaNote = () => {
        if (!this.running || !this.ctx) return;
        const t = this.ctx.currentTime;
        const idx = (step + Math.floor(Math.random() * 3)) % melodyScale.length;
        step = (step + 1 + (Math.random() < 0.4 ? 1 : 0)) % melodyScale.length;
        const freq = melodyScale[idx];

        this.triggerBellNote(freq, 0.085, 3.8, t);

        // Ocasionalmente responde con una quinta o tercera suave
        if (Math.random() < 0.42) {
          const replyFreq = melodyScale[(idx + 2) % melodyScale.length];
          this.triggerBellNote(replyFreq, 0.052, 3.4, t + 0.48);
        }
      };

      playPadChord();
      playCelestaNote();
      this.chordTimer = window.setInterval(playPadChord, 8200);
      this.arpTimer = window.setInterval(playCelestaNote, 2150);
    }

    triggerBellNote(freq, volume, duration, startTime) {
      if (!this.ctx || !this.warmFilter) return;
      const t = startTime || this.ctx.currentTime;
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const g2 = this.ctx.createGain();
      const env = this.ctx.createGain();

      osc1.type = 'sine';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(freq, t);
      osc2.frequency.setValueAtTime(freq * 2, t);
      g2.gain.value = 0.22;

      env.gain.setValueAtTime(0.0001, t);
      env.gain.exponentialRampToValueAtTime(volume, t + 0.035);
      env.gain.exponentialRampToValueAtTime(0.0001, t + duration);

      osc1.connect(env);
      osc2.connect(g2);
      g2.connect(env);
      env.connect(this.warmFilter);

      osc1.start(t);
      osc2.start(t);
      osc1.stop(t + duration + 0.1);
      osc2.stop(t + duration + 0.1);
    }

    playSparkleChord() {
      if (!this.running || !this.ctx) return;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      const base = this.ctx.currentTime;
      notes.forEach((f, i) => {
        this.triggerBellNote(f, 0.055, 2.8, base + i * 0.08);
      });
    }

    stop() {
      this.running = false;
      if (this.chordTimer) clearInterval(this.chordTimer);
      if (this.arpTimer) clearInterval(this.arpTimer);
      this.chordTimer = null;
      this.arpTimer = null;
      if (this.ctx && this.master) {
        const now = this.ctx.currentTime;
        this.master.gain.cancelScheduledValues(now);
        this.master.gain.setTargetAtTime(0.0001, now, 0.35);
      }
    }
  }

  // --------------------------------------------------------------------------
  // 7. Inicialización de Lienzo, Estado y Partículas
  // --------------------------------------------------------------------------
  const canvas = document.getElementById('scene');
  const ctx = canvas.getContext('2d', { alpha: false });
  const orbitLayer = document.getElementById('orbitLayer');

  const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || window.innerWidth < 700;
  const PARTICLE_COUNT = isMobile ? 4200 : 6800;
  const STAR_COUNT = isMobile ? 75 : 140;
  const FIREFLY_COUNT = isMobile ? 44 : 80;
  const TRAIL_MAX = 48;

  const state = {
    paletteKey: 'neonRose',
    charsetKey: 'code',
    dedication: 'Mi negrita',
    bloom: 1.0,
    targetBloom: 1.0,
    glow: 1.0,
    autoRotate: true,
    orbitMemories: true,
    firefliesOn: true,
    cinemaMode: false,

    rotY: 0.45,
    rotX: 0.25,
    velY: 0,
    velX: 0,
    zoom: isMobile ? 0.86 : 1.04,
    targetZoom: isMobile ? 0.86 : 1.04,

    rebloomProgress: 0,
    pointerX: -9999,
    pointerY: -9999,
    pointerEnergy: 0,

    // Transición suave de color de fondo
    bgCenter: [...PALETTES.neonRose.bgCenter],
    bgMid: [...PALETTES.neonRose.bgMid],
    bgEdge: [...PALETTES.neonRose.bgEdge]
  };

  const model = buildLuminousRose(PARTICLE_COUNT);
  const atlas = new LuminousAtlas();
  const sound = new CinematicSoundscape();

  // Arrays físicos de partículas
  const px = new Float32Array(PARTICLE_COUNT);
  const py = new Float32Array(PARTICLE_COUNT);
  const pz = new Float32Array(PARTICLE_COUNT);
  const vx = new Float32Array(PARTICLE_COUNT);
  const vy = new Float32Array(PARTICLE_COUNT);
  const vz = new Float32Array(PARTICLE_COUNT);
  const sx0 = new Float32Array(PARTICLE_COUNT);
  const sy0 = new Float32Array(PARTICLE_COUNT);
  const sz0 = new Float32Array(PARTICLE_COUNT);

  // Ordenamiento de profundidad O(N) en 200 cubetas
  const BUCKETS = 200;
  const projX = new Float32Array(PARTICLE_COUNT);
  const projY = new Float32Array(PARTICLE_COUNT);
  const projScale = new Float32Array(PARTICLE_COUNT);
  const projDepth = new Float32Array(PARTICLE_COUNT);
  const bucketHead = new Int32Array(BUCKETS);
  const nextIdx = new Int32Array(PARTICLE_COUNT);

  // Estrellas cósmicas de fondo
  const stars = Array.from({ length: STAR_COUNT }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.5 + Math.random() * 1.35,
    phase: Math.random() * Math.PI * 2,
    speed: 0.8 + Math.random() * 1.8
  }));

  // Luciérnagas en órbita
  const fireflies = Array.from({ length: FIREFLY_COUNT }, (_, i) => ({
    angle: (i / FIREFLY_COUNT) * Math.PI * 2 + Math.random() * 0.4,
    radius: 0.95 + Math.random() * 2.1,
    y: -2.2 + Math.random() * 4.2,
    speed: 0.14 + Math.random() * 0.28,
    driftY: 0.15 + Math.random() * 0.28,
    size: 0.5 + Math.random() * 0.95,
    phase: Math.random() * Math.PI * 2
  }));

  // Estela luminosa del puntero
  const trail = [];

  function spawnTrailSpark(x, y) {
    if (!state.firefliesOn) return;
    if (trail.length >= TRAIL_MAX) trail.shift();
    trail.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 0.9,
      vy: (Math.random() - 0.5) * 0.9 - 0.35,
      life: 1.0,
      size: 10 + Math.random() * 12
    });
  }

  function triggerRebloom(explosive = true) {
    state.rebloomProgress = 0;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const a = Math.random() * Math.PI * 2;
      const elev = (Math.random() - 0.5) * Math.PI;
      const dist = 2.6 + Math.random() * 3.6;
      sx0[i] = Math.cos(a) * Math.cos(elev) * dist;
      sy0[i] = Math.sin(elev) * dist - 0.25;
      sz0[i] = Math.sin(a) * Math.cos(elev) * dist;

      if (explosive) {
        // Explosión en vórtice tangencial
        vx[i] += Math.cos(a) * 0.18 - Math.sin(a) * 0.14;
        vy[i] += (Math.random() - 0.42) * 0.22;
        vz[i] += Math.sin(a) * 0.18 + Math.cos(a) * 0.14;
      } else {
        px[i] = sx0[i];
        py[i] = sy0[i];
        pz[i] = sz0[i];
      }
    }
    if (explosive) sound.playSparkleChord();
  }

  function getActiveGlyphs() {
    if (state.charsetKey === 'dedication') {
      const clean = state.dedication.trim().replace(/\s+/g, '');
      if (clean.length > 0) {
        const arr = Array.from(clean.toUpperCase()).slice(0, 22);
        arr.push('♡', '✦', '·');
        return arr;
      }
    }
    return CHARSETS[state.charsetKey] || CHARSETS.code;
  }

  function rebuildAtlas() {
    const pal = PALETTES[state.paletteKey] || PALETTES.neonRose;
    atlas.build(pal, getActiveGlyphs());
    document.documentElement.style.setProperty('--accent', pal.accent);
    document.documentElement.style.setProperty('--accent-glow', pal.accentGlow);
    document.documentElement.style.setProperty('--accent-soft', pal.accentSoft);
  }

  // Redimensionado HiDPI
  let viewW = window.innerWidth;
  let viewH = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(viewW * dpr);
    canvas.height = Math.floor(viewH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resize);
  resize();

  rebuildAtlas();
  triggerRebloom(false);

  // --------------------------------------------------------------------------
  // 8. Creación de los 6 Medallones de Recuerdos en Órbita 3D
  // --------------------------------------------------------------------------
  const orbNodes = MEMORIES.map((mem, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'memory-orb';
    btn.setAttribute('aria-label', `Abrir ${mem.label}`);
    btn.innerHTML = `<img src="${mem.thumb}" alt="${mem.label}" loading="eager" /><span class="orb-label">${mem.label}</span>`;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openGallery(idx);
    });
    orbitLayer.appendChild(btn);
    return {
      el: btn,
      angleOffset: (idx / MEMORIES.length) * Math.PI * 2,
      yOffset: Math.sin((idx / MEMORIES.length) * Math.PI * 2) * 0.62 - 0.15
    };
  });

  // --------------------------------------------------------------------------
  // 9. Interacción Táctil y Ratón en el Lienzo 3D
  // --------------------------------------------------------------------------
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;
  let lastTap = 0;
  let pinchDist = 0;
  let pinchZoom = 1;
  const pointers = new Map();

  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.size === 1) {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      state.pointerX = e.clientX;
      state.pointerY = e.clientY;
      state.pointerEnergy = 1;

      const now = performance.now();
      if (now - lastTap < 310) {
        triggerRebloom(true);
        showToast('Renaciendo en luz...');
        lastTap = 0;
      } else {
        lastTap = now;
      }
    } else if (pointers.size === 2) {
      isDragging = false;
      const p = Array.from(pointers.values());
      pinchDist = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
      pinchZoom = state.targetZoom;
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    state.pointerX = e.clientX;
    state.pointerY = e.clientY;
    state.pointerEnergy = Math.min(1, state.pointerEnergy + 0.18);
    if (Math.random() < 0.45) spawnTrailSpark(e.clientX, e.clientY);

    if (pointers.has(e.pointerId)) {
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    if (pointers.size === 2) {
      const p = Array.from(pointers.values());
      const dist = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
      if (pinchDist > 10) {
        state.targetZoom = clamp(pinchZoom * (dist / pinchDist), 0.56, 1.9);
      }
      return;
    }

    if (!isDragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;

    state.velY = dx * 0.0064;
    state.velX = dy * 0.0046;
    state.rotY += state.velY;
    state.rotX = clamp(state.rotX + state.velX, -0.82, 1.15);
  });

  function releasePointer(e) {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinchDist = 0;
    if (pointers.size === 0) isDragging = false;
  }

  canvas.addEventListener('pointerup', releasePointer);
  canvas.addEventListener('pointercancel', releasePointer);

  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    state.targetZoom = clamp(state.targetZoom * (e.deltaY > 0 ? 0.93 : 1.07), 0.56, 1.9);
  }, { passive: false });

  // --------------------------------------------------------------------------
  // 10. Galería de Recuerdos (Lightbox + Swipe + Presentación Automática)
  // --------------------------------------------------------------------------
  const galleryModal = document.getElementById('galleryModal');
  const galleryBackdrop = document.getElementById('galleryBackdrop');
  const galleryImage = document.getElementById('galleryImage');
  const stageAmbientBg = document.getElementById('stageAmbientBg');
  const galleryCaption = document.getElementById('galleryCaption');
  const galleryCounter = document.getElementById('galleryCounter');
  const galleryStage = document.getElementById('galleryStage');
  const thumbStrip = document.getElementById('thumbStrip');
  const btnMemories = document.getElementById('btnMemories');
  const btnCloseGallery = document.getElementById('btnCloseGallery');
  const btnPrevPhoto = document.getElementById('btnPrevPhoto');
  const btnNextPhoto = document.getElementById('btnNextPhoto');
  const btnSlideshow = document.getElementById('btnSlideshow');
  const slideshowIcon = document.getElementById('slideshowIcon');
  const slideshowLabel = document.getElementById('slideshowLabel');

  let galleryOpen = false;
  let currentPhotoIdx = 0;
  let slideshowTimer = null;

  const thumbButtons = MEMORIES.map((mem, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'thumb-item';
    btn.setAttribute('aria-label', `Ver ${mem.label}`);
    btn.innerHTML = `<img src="${mem.thumb}" alt="${mem.label}" />`;
    btn.addEventListener('click', () => showPhoto(idx));
    thumbStrip.appendChild(btn);
    return btn;
  });

  function showPhoto(index, instant = false) {
    currentPhotoIdx = (index + MEMORIES.length) % MEMORIES.length;
    const item = MEMORIES[currentPhotoIdx];
    galleryCounter.textContent = `${currentPhotoIdx + 1} / ${MEMORIES.length}`;
    galleryCaption.textContent = item.caption;
    stageAmbientBg.style.backgroundImage = `url("${item.src}")`;
    thumbButtons.forEach((b, i) => b.classList.toggle('active', i === currentPhotoIdx));

    if (instant) {
      galleryImage.src = item.src;
      galleryImage.alt = item.label;
      return;
    }

    galleryImage.classList.add('switching');
    window.setTimeout(() => {
      galleryImage.src = item.src;
      galleryImage.alt = item.label;
      galleryImage.classList.remove('switching');
    }, 150);
  }

  function setSlideshow(running) {
    if (slideshowTimer) {
      clearInterval(slideshowTimer);
      slideshowTimer = null;
    }
    btnSlideshow.classList.toggle('playing', running);
    slideshowIcon.textContent = running ? '❚❚' : '▶';
    slideshowLabel.textContent = running ? 'Pausa' : 'Auto';
    if (running) {
      slideshowTimer = window.setInterval(() => showPhoto(currentPhotoIdx + 1), 4200);
    }
  }

  function openGallery(startIndex = 0) {
    galleryOpen = true;
    setPanelOpen(false);
    showPhoto(startIndex, true);
    galleryModal.classList.remove('hidden');
    btnMemories.classList.add('active');
    sound.playSparkleChord();
  }

  function closeGallery() {
    galleryOpen = false;
    setSlideshow(false);
    galleryModal.classList.add('hidden');
    btnMemories.classList.remove('active');
  }

  btnMemories.addEventListener('click', () => openGallery(currentPhotoIdx));
  btnCloseGallery.addEventListener('click', closeGallery);
  galleryBackdrop.addEventListener('click', closeGallery);
  btnPrevPhoto.addEventListener('click', () => showPhoto(currentPhotoIdx - 1));
  btnNextPhoto.addEventListener('click', () => showPhoto(currentPhotoIdx + 1));
  btnSlideshow.addEventListener('click', () => setSlideshow(!slideshowTimer));

  // Gesto swipe izquierda / derecha en teléfono dentro de la galería
  let swipeStartX = 0;
  galleryStage.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) swipeStartX = e.touches[0].clientX;
  }, { passive: true });
  galleryStage.addEventListener('touchend', (e) => {
    if (!swipeStartX) return;
    const dx = e.changedTouches[0].clientX - swipeStartX;
    swipeStartX = 0;
    if (Math.abs(dx) > 42) {
      showPhoto(dx < 0 ? currentPhotoIdx + 1 : currentPhotoIdx - 1);
    }
  }, { passive: true });

  // --------------------------------------------------------------------------
  // 11. Panel de Estudio, Audio, Modo Cine y Exportar PNG
  // --------------------------------------------------------------------------
  const studioPanel = document.getElementById('studioPanel');
  const btnTogglePanel = document.getElementById('btnTogglePanel');
  const btnClosePanel = document.getElementById('btnClosePanel');
  const btnAudio = document.getElementById('btnAudio');
  const iconAudioOff = document.getElementById('iconAudioOff');
  const iconAudioOn = document.getElementById('iconAudioOn');
  const btnCinema = document.getElementById('btnCinema');
  const btnExitCinema = document.getElementById('btnExitCinema');
  const dedicationInput = document.getElementById('dedicationInput');
  const dedicationRibbon = document.getElementById('dedicationRibbon');
  const bloomSlider = document.getElementById('bloomSlider');
  const bloomValue = document.getElementById('bloomValue');
  const glowSlider = document.getElementById('glowSlider');
  const glowValue = document.getElementById('glowValue');
  const chkAutoRotate = document.getElementById('chkAutoRotate');
  const chkOrbitMemories = document.getElementById('chkOrbitMemories');
  const chkFireflies = document.getElementById('chkFireflies');
  const btnRebloom = document.getElementById('btnRebloom');
  const btnSavePng = document.getElementById('btnSavePng');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('show'), 2500);
  }

  function setPanelOpen(open) {
    studioPanel.classList.toggle('collapsed', !open);
    btnTogglePanel.classList.toggle('active', open);
    btnTogglePanel.setAttribute('aria-expanded', String(open));
  }

  btnTogglePanel.addEventListener('click', () => {
    setPanelOpen(studioPanel.classList.contains('collapsed'));
  });
  btnClosePanel.addEventListener('click', () => setPanelOpen(false));

  function updateDedicationRibbon() {
    const txt = state.dedication.trim();
    if (txt && txt.toLowerCase() !== 'mi negrita') {
      dedicationRibbon.textContent = `« ${txt} »`;
      dedicationRibbon.classList.add('visible');
    } else {
      dedicationRibbon.textContent = '';
      dedicationRibbon.classList.remove('visible');
    }
  }
  updateDedicationRibbon();

  document.querySelectorAll('.palette-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.paletteKey = btn.dataset.palette;
      document.querySelectorAll('.palette-chip').forEach((b) => b.classList.toggle('active', b === btn));
      rebuildAtlas();
    });
  });

  document.querySelectorAll('.pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.charsetKey = btn.dataset.charset;
      document.querySelectorAll('.pill-btn').forEach((b) => b.classList.toggle('active', b === btn));
      rebuildAtlas();
    });
  });

  dedicationInput.addEventListener('input', () => {
    state.dedication = dedicationInput.value;
    updateDedicationRibbon();
    if (state.dedication.trim().length > 0 && state.charsetKey !== 'dedication') {
      state.charsetKey = 'dedication';
      document.querySelectorAll('.pill-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.charset === 'dedication');
      });
    }
    rebuildAtlas();
  });

  bloomSlider.addEventListener('input', () => {
    state.targetBloom = parseFloat(bloomSlider.value);
    bloomValue.textContent = `${Math.round(state.targetBloom * 100)}%`;
  });

  glowSlider.addEventListener('input', () => {
    state.glow = parseFloat(glowSlider.value);
    glowValue.textContent = `${Math.round(state.glow * 100)}%`;
  });

  chkAutoRotate.addEventListener('change', () => { state.autoRotate = chkAutoRotate.checked; });
  chkFireflies.addEventListener('change', () => { state.firefliesOn = chkFireflies.checked; });
  chkOrbitMemories.addEventListener('change', () => {
    state.orbitMemories = chkOrbitMemories.checked;
    orbitLayer.classList.toggle('orbit-hidden', !state.orbitMemories);
  });

  btnAudio.addEventListener('click', () => {
    const active = sound.toggle();
    btnAudio.classList.toggle('active', active);
    iconAudioOff.classList.toggle('hidden', active);
    iconAudioOn.classList.toggle('hidden', !active);
    showToast(active ? 'Música ambiental activada' : 'Audio silenciado');
  });

  function setCinemaMode(enabled) {
    state.cinemaMode = enabled;
    document.body.classList.toggle('cinema-mode', enabled);
    btnExitCinema.classList.toggle('hidden', !enabled);
    if (enabled) setPanelOpen(false);
  }
  btnCinema.addEventListener('click', () => setCinemaMode(true));
  btnExitCinema.addEventListener('click', () => setCinemaMode(false));

  btnRebloom.addEventListener('click', () => {
    triggerRebloom(true);
    showToast('Renaciendo en luz...');
  });

  btnSavePng.addEventListener('click', () => {
    const out = document.createElement('canvas');
    out.width = canvas.width;
    out.height = canvas.height;
    const octx = out.getContext('2d');
    octx.drawImage(canvas, 0, 0);

    octx.save();
    octx.scale(dpr, dpr);
    octx.textAlign = 'center';
    octx.shadowColor = 'rgba(0,0,0,0.85)';
    octx.shadowBlur = 14;
    octx.fillStyle = 'rgba(255,248,252,0.95)';
    octx.font = '600 28px "Cormorant Garamond", Georgia, serif';
    octx.fillText('Mi negrita', viewW * 0.5, viewH - 58);
    octx.fillStyle = 'rgba(255,232,244,0.84)';
    octx.font = 'italic 19px "Cormorant Garamond", Georgia, serif';
    octx.fillText('« Incluso sin hablar, pienso en ti. »', viewW * 0.5, viewH - 30);
    octx.restore();

    const a = document.createElement('a');
    a.download = 'mi-negrita-rosa-luminosa.png';
    a.href = out.toDataURL('image/png');
    a.click();
    showToast('Imagen PNG guardada');
  });

  window.addEventListener('keydown', (e) => {
    if (document.activeElement === dedicationInput) return;
    if (galleryOpen) {
      if (e.key === 'Escape') closeGallery();
      if (e.key === 'ArrowRight') showPhoto(currentPhotoIdx + 1);
      if (e.key === 'ArrowLeft') showPhoto(currentPhotoIdx - 1);
      return;
    }
    const k = e.key.toLowerCase();
    if (k === 'h') setCinemaMode(!state.cinemaMode);
    if (k === 'm') btnAudio.click();
    if (k === 'r') triggerRebloom(true);
    if (k === 'g') openGallery(currentPhotoIdx);
  });

  // --------------------------------------------------------------------------
  // 12. Bucle Principal de Renderizado 3D (60 FPS)
  // --------------------------------------------------------------------------
  let lastFrame = performance.now();

  function animate(now) {
    requestAnimationFrame(animate);

    const dt = Math.min(0.038, (now - lastFrame) / 1000);
    lastFrame = now;
    const t = now * 0.001;

    state.bloom = lerp(state.bloom, state.targetBloom, 0.08);
    state.zoom = lerp(state.zoom, state.targetZoom, 0.1);
    state.pointerEnergy *= 0.93;

    if (!isDragging) {
      if (state.autoRotate) state.rotY += dt * 0.25;
      state.rotY += state.velY;
      state.rotX = clamp(state.rotX + state.velX, -0.82, 1.15);
      state.velY *= 0.93;
      state.velX *= 0.92;
    }

    state.rebloomProgress = Math.min(1, state.rebloomProgress + dt * 0.56);
    const formEase = 1 - Math.pow(1 - state.rebloomProgress, 3);

    const pal = PALETTES[state.paletteKey] || PALETTES.neonRose;

    // Transición suave del cielo / nebulosa
    for (let c = 0; c < 3; c++) {
      state.bgCenter[c] = lerp(state.bgCenter[c], pal.bgCenter[c], 0.06);
      state.bgMid[c] = lerp(state.bgMid[c], pal.bgMid[c], 0.06);
      state.bgEdge[c] = lerp(state.bgEdge[c], pal.bgEdge[c], 0.06);
    }

    // 1) Fondo cósmico con nebulosa luminosa
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    const bgGrad = ctx.createRadialGradient(
      viewW * 0.5, viewH * 0.41, 18,
      viewW * 0.5, viewH * 0.48, Math.max(viewW, viewH) * 0.72
    );
    bgGrad.addColorStop(0, `rgb(${state.bgCenter[0] | 0},${state.bgCenter[1] | 0},${state.bgCenter[2] | 0})`);
    bgGrad.addColorStop(0.52, `rgb(${state.bgMid[0] | 0},${state.bgMid[1] | 0},${state.bgMid[2] | 0})`);
    bgGrad.addColorStop(1, `rgb(${state.bgEdge[0] | 0},${state.bgEdge[1] | 0},${state.bgEdge[2] | 0})`);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, viewW, viewH);

    // Estrellas sutiles de fondo
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const tw = 0.22 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
      ctx.globalAlpha = tw;
      ctx.fillStyle = '#fff5fa';
      ctx.beginPath();
      ctx.arc(s.x * viewW, s.y * viewH, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Halo atmosférico radiante detrás de la rosa
    const auraR = Math.min(viewW, viewH) * 0.44 * state.zoom;
    const [ar, ag, ab] = pal.petalStops[2];
    const aura = ctx.createRadialGradient(viewW * 0.5, viewH * 0.41, 0, viewW * 0.5, viewH * 0.41, auraR);
    aura.addColorStop(0, `rgba(${ar},${ag},${ab},${0.22 * state.glow})`);
    aura.addColorStop(0.52, `rgba(${ar},${ag},${ab},${0.06 * state.glow})`);
    aura.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = 1;
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, viewW, viewH);

    // 2) Proyección 3D y física de partículas
    const breeze = Math.sin(t * 0.85) * 0.032;
    const cosY = Math.cos(state.rotY);
    const sinY = Math.sin(state.rotY);
    const cosX = Math.cos(state.rotX + breeze * 0.4);
    const sinX = Math.sin(state.rotX + breeze * 0.4);

    const fov = Math.min(viewW, viewH) * 0.62 * state.zoom;
    const camDist = 5.45;
    const centerX = viewW * 0.5;
    const centerY = viewH * 0.44;
    const modelOffsetY = 0.50;

    bucketHead.fill(-1);
    const minZ = -3.4;
    const maxZ = 3.4;
    const invRangeZ = (BUCKETS - 1) / (maxZ - minZ);
    const bloomBlend = clamp((state.bloom - 0.30) / 0.70, 0, 1.38);
    const springK = 0.095 + formEase * 0.065;
    const damping = 0.79;
    const swirlAmt = (1 - formEase) * 2.8;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const m = model[i];
      let tx = m.bx + (m.ox - m.bx) * bloomBlend;
      let ty = m.by + (m.oy - m.by) * bloomBlend + modelOffsetY;
      let tz = m.bz + (m.oz - m.bz) * bloomBlend;

      const breathe = 1 + Math.sin(t * 1.45 + m.phase) * 0.016;
      tx *= breathe;
      tz *= breathe;
      tx += Math.sin(t * 0.92 + ty * 0.95) * 0.026 * Math.max(0, ty + 1.8);

      if (formEase < 0.999) {
        const ang = swirlAmt * (0.85 + (i % 17) * 0.05);
        const cs = Math.cos(ang);
        const sn = Math.sin(ang);
        const rx = sx0[i] * cs - sz0[i] * sn;
        const rz = sx0[i] * sn + sz0[i] * cs;
        tx = lerp(rx, tx, formEase);
        ty = lerp(sy0[i], ty, formEase);
        tz = lerp(rz, tz, formEase);
      }

      vx[i] = (vx[i] + (tx - px[i]) * springK) * damping;
      vy[i] = (vy[i] + (ty - py[i]) * springK) * damping;
      vz[i] = (vz[i] + (tz - pz[i]) * springK) * damping;

      px[i] += vx[i];
      py[i] += vy[i];
      pz[i] += vz[i];

      const x1 = px[i] * cosY - pz[i] * sinY;
      const z1 = px[i] * sinY + pz[i] * cosY;
      const y2 = py[i] * cosX - z1 * sinX;
      const z2 = py[i] * sinX + z1 * cosX;

      const perspZ = camDist - z2;
      if (perspZ <= 0.45) continue;

      const scale = fov / perspZ;
      let sx = centerX + x1 * scale;
      let sy = centerY - y2 * scale;

      // Onda magnética interactiva
      if (state.pointerEnergy > 0.04) {
        const mdx = sx - state.pointerX;
        const mdy = sy - state.pointerY;
        const d2 = mdx * mdx + mdy * mdy;
        const rad = isMobile ? 90 : 122;
        if (d2 < rad * rad && d2 > 1) {
          const d = Math.sqrt(d2);
          const push = (1 - d / rad) * 22 * state.pointerEnergy;
          sx += (mdx / d) * push;
          sy += (mdy / d) * push;
        }
      }

      projX[i] = sx;
      projY[i] = sy;
      projScale[i] = scale;
      projDepth[i] = z2;

      const bIdx = clamp(Math.floor((z2 - minZ) * invRangeZ), 0, BUCKETS - 1);
      nextIdx[i] = bucketHead[bIdx];
      bucketHead[bIdx] = i;
    }

    // 3) Renderizado aditivo puro (glow neón característico del primer proyecto)
    ctx.globalCompositeOperation = 'lighter';
    const cs = atlas.cell;
    const gLen = atlas.glyphs.length;
    const pRows = atlas.petalRows;
    const sRows = atlas.stemRows;
    const coreRow = pRows + sRows;
    const orbRow = coreRow + 1;
    const img = atlas.canvas;

    for (let b = 0; b < BUCKETS; b++) {
      let i = bucketHead[b];
      while (i !== -1) {
        const m = model[i];
        const depthNorm = clamp((projDepth[i] + 2.0) / 4.0, 0, 1);

        let rowIdx = 0;
        if (m.kind === 0) {
          const lit = clamp(m.colorT * (0.72 + depthNorm * 0.42), 0, 1);
          rowIdx = Math.min(pRows - 1, Math.floor(lit * pRows));
        } else if (m.kind === 1) {
          const lit = clamp(m.colorT * (0.72 + depthNorm * 0.38), 0, 1);
          rowIdx = pRows + Math.min(sRows - 1, Math.floor(lit * sRows));
        } else {
          rowIdx = coreRow;
        }

        const colIdx = m.glyphSeed % gLen;
        const twinkle = 0.84 + 0.16 * Math.sin(t * 2.8 + m.phase);
        const alpha = clamp(m.alpha * (0.45 + depthNorm * 0.58) * twinkle * state.glow, 0.06, 0.96);
        const sz = m.size * (projScale[i] * 0.046);
        const half = sz * 0.5;

        ctx.globalAlpha = alpha;
        ctx.drawImage(img, colIdx * cs, rowIdx * cs, cs, cs, projX[i] - half, projY[i] - half, sz, sz);

        // Micro destello bokeh en bordes luminosos y corazón
        if ((m.kind === 2 || (m.isHighlight && (i & 3) === 0)) && state.glow > 0.7) {
          const orbCol = m.kind === 2 ? 2 : m.kind === 1 ? 3 : 1;
          const haloSz = sz * 1.48;
          ctx.globalAlpha = alpha * 0.34;
          ctx.drawImage(img, orbCol * cs, orbRow * cs, cs, cs, projX[i] - haloSz * 0.5, projY[i] - haloSz * 0.5, haloSz, haloSz);
        }

        i = nextIdx[i];
      }
    }

    // 4) Luciérnagas luminosas y estelas del puntero
    if (state.firefliesOn) {
      for (let i = 0; i < fireflies.length; i++) {
        const f = fireflies[i];
        const ang = f.angle + t * f.speed;
        const fx = Math.cos(ang) * f.radius;
        const fy = f.y + Math.sin(t * f.driftY + f.phase) * 0.36 + modelOffsetY;
        const fz = Math.sin(ang) * f.radius;

        const x1 = fx * cosY - fz * sinY;
        const z1 = fx * sinY + fz * cosY;
        const y2 = fy * cosX - z1 * sinX;
        const z2 = fy * sinX + z1 * cosX;

        const perspZ = camDist - z2;
        if (perspZ <= 0.6) continue;
        const sc = fov / perspZ;
        const sx = centerX + x1 * sc;
        const sy = centerY - y2 * sc;
        const pulse = 0.32 + 0.68 * (0.5 + 0.5 * Math.sin(t * 2.4 + f.phase));
        const sz = (15 + f.size * 15) * (sc / 360);

        ctx.globalAlpha = pulse * 0.82 * state.glow;
        ctx.drawImage(img, 4 * cs, orbRow * cs, cs, cs, sx - sz * 0.5, sy - sz * 0.5, sz, sz);
      }

      // Estela de destellos del cursor/dedo
      for (let i = trail.length - 1; i >= 0; i--) {
        const sp = trail[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.life -= dt * 1.65;
        if (sp.life <= 0) {
          trail.splice(i, 1);
          continue;
        }
        const sz = sp.size * sp.life;
        ctx.globalAlpha = sp.life * 0.72 * state.glow;
        ctx.drawImage(img, 5 * cs, orbRow * cs, cs, cs, sp.x - sz * 0.5, sp.y - sz * 0.5, sz, sz);
      }
    }

    // 5) Actualización de los 6 Medallones de Recuerdos en órbita 3D alrededor de la rosa
    if (state.orbitMemories) {
      const orbitR = isMobile ? 1.88 : 2.38;
      const orbitSpeed = 0.14;

      for (let i = 0; i < orbNodes.length; i++) {
        const node = orbNodes[i];
        const ang = node.angleOffset + t * orbitSpeed + state.rotY * 0.35;
        const ox = Math.cos(ang) * orbitR;
        const oz = Math.sin(ang) * orbitR;
        const oy = node.yOffset + Math.sin(t * 0.95 + i * 1.2) * 0.16 + modelOffsetY * 0.35;

        const y2 = oy * cosX - oz * sinX;
        const z2 = oy * sinX + oz * cosX;

        const perspZ = camDist - z2;
        const sc = fov / Math.max(1.2, perspZ);
        const screenX = clamp(centerX + ox * sc, 36, viewW - 36);
        const screenY = clamp(centerY - y2 * sc, 92, viewH - 68);

        // Escala y opacidad por profundidad (suaves cuando pasan por atrás)
        const depthT = clamp((z2 + orbitR) / (orbitR * 2), 0, 1);
        const orbScale = lerp(0.66, 1.08, depthT);
        const orbAlpha = lerp(0.42, 0.96, depthT);

        node.el.style.transform = `translate3d(${screenX.toFixed(1)}px, ${screenY.toFixed(1)}px, 0) scale(${orbScale.toFixed(3)})`;
        node.el.style.opacity = orbAlpha.toFixed(3);
        node.el.style.zIndex = String(10 + Math.round(depthT * 30));
      }
    }
  }

  requestAnimationFrame(animate);
})();
