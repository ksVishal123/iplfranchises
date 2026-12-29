import type { Player, Team, TeamId } from '../types/ipl';

export interface PosterTheme {
  bgFrom: string;
  bgVia: string;
  bgTo: string;
  headingColor: string;
  ribbonBg: string;
  ribbonText: string;
  nameText: string;
  watermarkColor: string;
  isLightBg: boolean;
}

export const POSTER_THEMES: Record<TeamId, PosterTheme> = {
  csk: {
    bgFrom: '#FFF017',
    bgVia: '#FACC15',
    bgTo: '#EAB308',
    headingColor: '#1E3A8A',
    ribbonBg: '#1D3566',
    ribbonText: '#FFFFFF',
    nameText: '#0F172A',
    watermarkColor: 'rgba(217, 119, 6, 0.20)',
    isLightBg: true,
  },
  mi: {
    bgFrom: '#0057C2',
    bgVia: '#004299',
    bgTo: '#061D4A',
    headingColor: '#F5D061',
    ribbonBg: '#D4AF37',
    ribbonText: '#090D16',
    nameText: '#FFFFFF',
    watermarkColor: 'rgba(245, 208, 97, 0.14)',
    isLightBg: false,
  },
  rcb: {
    bgFrom: '#C81E35',
    bgVia: '#8B1024',
    bgTo: '#16090C',
    headingColor: '#F5D061',
    ribbonBg: '#D4AF37',
    ribbonText: '#090D16',
    nameText: '#FFFFFF',
    watermarkColor: 'rgba(245, 208, 97, 0.14)',
    isLightBg: false,
  },
  kkr: {
    bgFrom: '#581C87',
    bgVia: '#3B0E64',
    bgTo: '#19072E',
    headingColor: '#FACC15',
    ribbonBg: '#F2C029',
    ribbonText: '#1E0A3C',
    nameText: '#FFFFFF',
    watermarkColor: 'rgba(250, 204, 21, 0.14)',
    isLightBg: false,
  },
  gt: {
    bgFrom: '#1E2A4A',
    bgVia: '#131C35',
    bgTo: '#090E1D',
    headingColor: '#E5C878',
    ribbonBg: '#DBBE6E',
    ribbonText: '#0F172A',
    nameText: '#FFFFFF',
    watermarkColor: 'rgba(219, 190, 110, 0.14)',
    isLightBg: false,
  },
  dc: {
    bgFrom: '#1D4ED8',
    bgVia: '#16358F',
    bgTo: '#7F1D1D',
    headingColor: '#FFFFFF',
    ribbonBg: '#EF1B23',
    ribbonText: '#FFFFFF',
    nameText: '#FFFFFF',
    watermarkColor: 'rgba(255, 255, 255, 0.12)',
    isLightBg: false,
  },
  lsg: {
    bgFrom: '#0369A1',
    bgVia: '#0C3B7A',
    bgTo: '#9A3412',
    headingColor: '#FDE047',
    ribbonBg: '#F26522',
    ribbonText: '#FFFFFF',
    nameText: '#FFFFFF',
    watermarkColor: 'rgba(255, 255, 255, 0.12)',
    isLightBg: false,
  },
  pbks: {
    bgFrom: '#DC2626',
    bgVia: '#991B1B',
    bgTo: '#450A0A',
    headingColor: '#FDE68A',
    ribbonBg: '#F5D061',
    ribbonText: '#1C090A',
    nameText: '#FFFFFF',
    watermarkColor: 'rgba(253, 230, 138, 0.14)',
    isLightBg: false,
  },
  rr: {
    bgFrom: '#DB2777',
    bgVia: '#9D174D',
    bgTo: '#1E3A8A',
    headingColor: '#FDE047',
    ribbonBg: '#1D4ED8',
    ribbonText: '#FFFFFF',
    nameText: '#FFFFFF',
    watermarkColor: 'rgba(255, 255, 255, 0.13)',
    isLightBg: false,
  },
  srh: {
    bgFrom: '#F97316',
    bgVia: '#C2410C',
    bgTo: '#1C110A',
    headingColor: '#FEF08A',
    ribbonBg: '#18181B',
    ribbonText: '#FACC15',
    nameText: '#FFFFFF',
    watermarkColor: 'rgba(254, 240, 138, 0.15)',
    isLightBg: false,
  },
};

export const XI_ROW_CONFIG = [
  { label: 'OPENERS', slots: [0, 1] },
  { label: 'TOP ORDER', slots: [2, 3, 4] },
  { label: 'MIDDLE ORDER', slots: [5, 6, 7] },
  { label: 'LOWER ORDER', slots: [8, 9, 10] },
];

export function shortPosterName(p: Player): string {
  const clean = p.name.replace(/\(.*?\)/g, '').trim();
  const parts = clean.split(/\s+/);
  const base = parts.length > 1 ? parts[parts.length - 1] : parts[0];
  const display = base.length <= 2 && parts.length > 1 ? parts[0] : base;
  const tags: string[] = [];
  if (p.isCaptain) tags.push('C');
  if (p.role === 'Wicketkeeper') tags.push('WK');
  const tagStr = tags.length ? ` (${tags.join('/')})` : '';
  return `${display.toUpperCase()}${tagStr}`;
}

export interface GeneratedPoster {
  blob: Blob;
  url: string;
  filename: string;
  title: string;
}

export function isMobileBrowser(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const isTouchMac =
    /Macintosh/i.test(ua) && typeof navigator.maxTouchPoints === 'number' && navigator.maxTouchPoints > 1;
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|Instagram|FBAN|FBAV|WhatsApp/i.test(ua) || isTouchMac;
}

export async function sharePosterNative(poster: GeneratedPoster): Promise<boolean> {
  try {
    const file = new File([poster.blob], poster.filename, { type: 'image/jpeg' });
    const hasShare = typeof navigator.share === 'function';
    const canShare =
      typeof navigator.canShare === 'function' ? navigator.canShare({ files: [file] }) : true;
    if (hasShare && canShare) {
      await navigator.share({
        title: poster.title,
        text: `${poster.title} — IPL 2027`,
        files: [file],
      });
      return true;
    }
  } catch (err) {
    // User cancelled share sheet or unsupported
    if (err instanceof DOMException && err.name === 'AbortError') return false;
  }
  return false;
}

/* Safe rounded-rectangle path helper compatible with ALL mobile browsers (incl. older iOS/Android) */
function drawRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  radii: number | [number, number, number, number]
) {
  const [tl, tr, br, bl] = Array.isArray(radii) ? radii : [radii, radii, radii, radii];
  const rTL = Math.min(tl, w / 2, h / 2);
  const rTR = Math.min(tr, w / 2, h / 2);
  const rBR = Math.min(br, w / 2, h / 2);
  const rBL = Math.min(bl, w / 2, h / 2);

  ctx.beginPath();
  ctx.moveTo(x + rTL, y);
  ctx.lineTo(x + w - rTR, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rTR);
  ctx.lineTo(x + w, y + h - rBR);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rBR, y + h);
  ctx.lineTo(x + rBL, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rBL);
  ctx.lineTo(x, y + rTL);
  ctx.quadraticCurveTo(x, y, x + rTL, y);
  ctx.closePath();
}

/* ---------- IN-MEMORY IMAGE CACHE + PARALLEL LOADER ---------- */
const imageCache = new Map<string, HTMLImageElement>();
const inflightCache = new Map<string, Promise<HTMLImageElement | null>>();

export function loadCachedImage(src: string): Promise<HTMLImageElement | null> {
  if (!src) return Promise.resolve(null);
  const cached = imageCache.get(src);
  if (cached) return Promise.resolve(cached);
  const existing = inflightCache.get(src);
  if (existing) return existing;

  const promise = new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    let done = false;
    const finish = (val: HTMLImageElement | null) => {
      if (done) return;
      done = true;
      // Only cache successful loads so flaky mobile networks can retry cleanly
      if (val) imageCache.set(src, val);
      inflightCache.delete(src);
      resolve(val);
    };
    const timer = window.setTimeout(() => finish(null), 10000);
    img.onload = () => {
      window.clearTimeout(timer);
      finish(img);
    };
    img.onerror = () => {
      window.clearTimeout(timer);
      finish(null);
    };
    img.src = src;
  });

  inflightCache.set(src, promise);
  return promise;
}

export async function preloadImagesParallel(urls: (string | null | undefined)[]): Promise<Map<string, HTMLImageElement | null>> {
  const unique = Array.from(new Set(urls.filter((u): u is string => Boolean(u))));
  const loaded = await Promise.all(unique.map((u) => loadCachedImage(u)));
  const map = new Map<string, HTMLImageElement | null>();
  unique.forEach((u, i) => map.set(u, loaded[i]));
  return map;
}

async function waitFontsReady(): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) return;
  await Promise.race([
    document.fonts.ready,
    new Promise<void>((r) => window.setTimeout(r, 1200)),
  ]);
}

function canvasToPoster(
  canvas: HTMLCanvasElement,
  filename: string,
  title: string
): Promise<GeneratedPoster> {
  return new Promise((resolve, reject) => {
    const finalize = (blob: Blob) => {
      const url = URL.createObjectURL(blob);
      const mobile = isMobileBrowser();

      // Trigger direct download automatically on desktop & Android Chrome
      // (On iOS Safari / in-app WebViews, we also return the poster for the instant Save/Share modal!)
      const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent || '');
      if (!isIOS) {
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.rel = 'noopener';
        document.body.appendChild(a);
        a.click();
        a.remove();
      }

      // On desktop, keep Blob URL alive for 60s so browser download managers never abort;
      // On mobile, PosterSaveModal manages the URL lifecycle while preview is open.
      if (!mobile) {
        window.setTimeout(() => URL.revokeObjectURL(url), 60000);
      }

      resolve({ blob, url, filename, title });
    };

    if (typeof canvas.toBlob === 'function') {
      canvas.toBlob(
        (blob) => {
          if (blob) {
            finalize(blob);
          } else {
            try {
              const dataUrl = canvas.toDataURL('image/jpeg', 0.94);
              const bin = atob(dataUrl.split(',')[1]);
              const bytes = new Uint8Array(bin.length);
              for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
              finalize(new Blob([bytes], { type: 'image/jpeg' }));
            } catch (e) {
              reject(e);
            }
          }
        },
        'image/jpeg',
        0.94
      );
    } else {
      try {
        const dataUrl = canvas.toDataURL('image/jpeg', 0.94);
        const bin = atob(dataUrl.split(',')[1]);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        finalize(new Blob([bytes], { type: 'image/jpeg' }));
      } catch (e) {
        reject(e);
      }
    }
  });
}

function roleShortCode(role: Player['role']): string {
  switch (role) {
    case 'Batter':
      return 'BAT';
    case 'Bowler':
      return 'BOWL';
    case 'All-rounder':
      return 'AR';
    case 'Wicketkeeper':
      return 'WK';
  }
}

interface OpaqueBounds {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
}

const boundsCache = new Map<string, OpaqueBounds>();

/**
 * Computes the tight non-transparent bounding box of a PNG cutout in <0.5ms
 * on a downscaled 96x96 canvas (cached per URL). Keeps every player uniformly
 * centered and properly scaled regardless of transparent padding in source PNGs.
 */
function getOpaqueBounds(img: HTMLImageElement, url: string): OpaqueBounds {
  const cached = boundsCache.get(url);
  if (cached) return cached;

  const full: OpaqueBounds = { sx: 0, sy: 0, sw: img.width, sh: img.height };
  if (/\.(jpe?g)$/i.test(url) || !img.width || !img.height) {
    boundsCache.set(url, full);
    return full;
  }

  try {
    const sampleSize = 96;
    const scale = Math.min(sampleSize / img.width, sampleSize / img.height, 1);
    const sw = Math.max(1, Math.round(img.width * scale));
    const sh = Math.max(1, Math.round(img.height * scale));
    const c = document.createElement('canvas');
    c.width = sw;
    c.height = sh;
    const g = c.getContext('2d', { willReadFrequently: true });
    if (!g) {
      boundsCache.set(url, full);
      return full;
    }
    g.drawImage(img, 0, 0, sw, sh);
    const data = g.getImageData(0, 0, sw, sh).data;

    let minX = sw;
    let minY = sh;
    let maxX = -1;
    let maxY = -1;
    for (let y = 0; y < sh; y++) {
      const row = y * sw * 4;
      for (let x = 0; x < sw; x++) {
        if (data[row + x * 4 + 3] > 20) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    if (maxX <= minX || maxY <= minY) {
      boundsCache.set(url, full);
      return full;
    }

    const invX = img.width / sw;
    const invY = img.height / sh;
    const padX = Math.round(invX * 1.5);
    const padY = Math.round(invY * 1.5);
    const sx = Math.max(0, Math.floor(minX * invX) - padX);
    const sy = Math.max(0, Math.floor(minY * invY) - padY);
    const ex = Math.min(img.width, Math.ceil((maxX + 1) * invX) + padX);
    const ey = Math.min(img.height, Math.ceil((maxY + 1) * invY) + padY);
    const result: OpaqueBounds = {
      sx,
      sy,
      sw: Math.max(1, ex - sx),
      sh: Math.max(1, ey - sy),
    };
    boundsCache.set(url, result);
    return result;
  } catch {
    boundsCache.set(url, full);
    return full;
  }
}

function drawFitText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  startSize: number,
  minSize: number,
  fontTemplate: (size: number) => string,
  stroke?: { color: string; width: number }
) {
  let size = startSize;
  ctx.font = fontTemplate(size);
  while (ctx.measureText(text).width > maxWidth && size > minSize) {
    size -= 1;
    ctx.font = fontTemplate(size);
  }
  if (stroke) {
    ctx.lineWidth = stroke.width;
    ctx.strokeStyle = stroke.color;
    ctx.strokeText(text, x, y);
  }
  ctx.fillText(text, x, y);
}

function drawCroppedPortrait(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  url: string,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const isJpg = /\.(jpe?g)$/i.test(url);
  if (isJpg) {
    const imgRatio = img.width / img.height;
    const boxRatio = w / h;
    let sw = img.width;
    let sh = img.height;
    let sx = 0;
    let sy = 0;
    if (imgRatio > boxRatio) {
      sw = img.height * boxRatio;
      sx = (img.width - sw) / 2;
    } else {
      sh = img.width / boxRatio;
      sy = 0;
    }
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  } else {
    const b = getOpaqueBounds(img, url);
    // Fit visible subject cleanly inside the card, bottom-aligned with a tiny top headroom
    const scale = Math.min(w / b.sw, (h * 0.96) / b.sh);
    const dw = b.sw * scale;
    const dh = b.sh * scale;
    ctx.drawImage(img, b.sx, b.sy, b.sw, b.sh, x + (w - dw) / 2, y + h - dh, dw, dh);
  }
}

/* ---------- 1. FAST PLAYING XI POSTER EXPORT (1080×1320) ---------- */
export async function downloadPlayingXIPoster(opts: {
  team: Team;
  xiPlayers: Player[];
  impactPlayer: Player | null;
  heroPlayer: Player | null;
  showPhotos: boolean;
}): Promise<GeneratedPoster | null> {
  const { team, xiPlayers, impactPlayer, heroPlayer, showPhotos } = opts;
  const theme = POSTER_THEMES[team.id];

  // Parallel preload ALL images + fonts at once (instant if already cached!)
  const urlsToLoad: (string | null | undefined)[] = [`/logos/${team.id}.png`];
  if (showPhotos) {
    urlsToLoad.push(heroPlayer?.photoUrl);
    xiPlayers.forEach((p) => urlsToLoad.push(p.photoUrl));
  }
  const [imgs] = await Promise.all([preloadImagesParallel(urlsToLoad), waitFontsReady()]);

  const W = 1080;
  const H = 1320;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Layout geometry: cleanly separated Left Hero Column (x: 36..374) & Right Formation Column (x: 425..1045)
  const leftX = 36;
  const leftW = 338;
  const leftCenterX = leftX + leftW / 2; // 205
  const rightCenterX = 735;

  // 1. Vibrant Team Gradient Background
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, theme.bgFrom);
  grad.addColorStop(0.55, theme.bgVia);
  grad.addColorStop(1, theme.bgTo);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(rightCenterX, H * 0.45, 40, rightCenterX, H * 0.45, 560);
  glow.addColorStop(0, 'rgba(255,255,255,0.20)');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Giant Watermark centered in right half
  ctx.save();
  ctx.fillStyle = theme.watermarkColor;
  ctx.font = 'italic 900 320px "Barlow Condensed", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(team.shortName, rightCenterX, H * 0.62);
  ctx.restore();

  // 2. Top Header Title (centered cleanly over the Right Formation Column)
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = theme.headingColor;
  ctx.shadowColor = 'rgba(0,0,0,0.35)';
  ctx.shadowBlur = 12;
  drawFitText(
    ctx,
    `${team.shortName} MY PLAYING XI`,
    rightCenterX,
    90,
    600,
    66,
    46,
    (sz) => `italic 900 ${sz}px "Barlow Condensed", sans-serif`
  );
  ctx.fillStyle = theme.isLightBg ? 'rgba(15,23,42,0.78)' : 'rgba(255,255,255,0.80)';
  ctx.shadowBlur = 0;
  drawFitText(
    ctx,
    `TATA IPL 2027  •  ${team.name.toUpperCase()}`,
    rightCenterX,
    126,
    600,
    22,
    15,
    (sz) => `800 ${sz}px "Plus Jakarta Sans", sans-serif`
  );
  ctx.restore();

  // 3. Left Column: Official Team Logo + Auto-Trimmed Featured Captain Cutout
  const logoImg = imgs.get(`/logos/${team.id}.png`);
  if (logoImg) {
    const logoCY = 160;
    const logoR = 82;
    ctx.save();
    ctx.beginPath();
    ctx.arc(leftCenterX, logoCY, logoR, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.96)';
    ctx.shadowColor = 'rgba(0,0,0,0.35)';
    ctx.shadowBlur = 22;
    ctx.fill();
    ctx.restore();
    const logoDraw = 132;
    ctx.drawImage(logoImg, leftCenterX - logoDraw / 2, logoCY - logoDraw / 2, logoDraw, logoDraw);
  }

  // Hero Cutout strictly contained inside Left Column (x: 36..374, y: 270..885) — NEVER overlaps right circles!
  const heroBoxTop = 270;
  const heroBoxBottom = 885;
  const heroBoxH = heroBoxBottom - heroBoxTop; // 615
  if (heroPlayer && showPhotos && heroPlayer.photoUrl) {
    const heroImg = imgs.get(heroPlayer.photoUrl);
    if (heroImg) {
      const b = getOpaqueBounds(heroImg, heroPlayer.photoUrl);
      const isJpg = /\.(jpe?g)$/i.test(heroPlayer.photoUrl);
      ctx.save();
      if (isJpg) {
        drawRoundRect(ctx, leftX + 14, heroBoxTop + 40, leftW - 28, heroBoxH - 60, 28);
        ctx.clip();
        drawCroppedPortrait(ctx, heroImg, heroPlayer.photoUrl, leftX + 14, heroBoxTop + 40, leftW - 28, heroBoxH - 60);
      } else {
        // Strict clip guard so wide poses NEVER touch the right column
        ctx.beginPath();
        ctx.rect(leftX - 10, heroBoxTop, leftW + 20, heroBoxH);
        ctx.clip();

        const maxW = leftW; // 338px max width
        const maxH = heroBoxH - 12; // 603px max height
        const scale = Math.min(maxW / b.sw, maxH / b.sh);
        const dw = b.sw * scale;
        const dh = b.sh * scale;
        const drawX = leftCenterX - dw / 2;
        const drawY = heroBoxBottom - dh;

        ctx.shadowColor = 'rgba(0,0,0,0.42)';
        ctx.shadowBlur = 24;
        ctx.drawImage(heroImg, b.sx, b.sy, b.sw, b.sh, drawX, drawY, dw, dh);
      }
      ctx.restore();
    }
  }

  // Left bottom Captain card (x: 36..374, y: 885..997)
  ctx.save();
  ctx.fillStyle = 'rgba(9,11,18,0.88)';
  drawRoundRect(ctx, leftX, 885, leftW, 112, 22);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#F5D061';
  ctx.font = '800 17px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(heroPlayer?.isCaptain ? '2027 FRANCHISE CAPTAIN' : '2027 LEADER', leftCenterX, 922);
  ctx.fillStyle = '#FFFFFF';
  drawFitText(
    ctx,
    (heroPlayer?.name ?? team.management.captain).toUpperCase(),
    leftCenterX,
    968,
    leftW - 28,
    36,
    22,
    (sz) => `900 ${sz}px "Barlow Condensed", sans-serif`
  );
  ctx.restore();

  if (impactPlayer) {
    ctx.save();
    ctx.fillStyle = 'rgba(9,11,18,0.90)';
    drawRoundRect(ctx, leftX, 1018, leftW, 126, 22);
    ctx.fill();
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = '#38BDF8';
    ctx.font = '800 17px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('⚡ IMPACT PLAYER (12TH)', leftCenterX, 1054);
    ctx.fillStyle = '#FFFFFF';
    drawFitText(
      ctx,
      impactPlayer.name.toUpperCase(),
      leftCenterX,
      1098,
      leftW - 28,
      34,
      20,
      (sz) => `900 ${sz}px "Barlow Condensed", sans-serif`
    );
    ctx.fillStyle = 'rgba(255,255,255,0.70)';
    ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(impactPlayer.role.toUpperCase(), leftCenterX, 1126);
    ctx.restore();
  }

  // 4. Right Column: 4 Evenly-Spaced Formation Rows (x: 425..1045, center 735)
  const rowRibbonY = [178, 442, 706, 970];

  for (let r = 0; r < XI_ROW_CONFIG.length; r++) {
    const cfg = XI_ROW_CONFIG[r];
    const ry = rowRibbonY[r];

    // Section Ribbon Header
    ctx.save();
    ctx.fillStyle = theme.ribbonBg;
    drawRoundRect(ctx, rightCenterX - 148, ry, 296, 36, 8);
    ctx.fill();
    ctx.fillStyle = theme.ribbonText;
    ctx.font = 'italic 900 24px "Barlow Condensed", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(cfg.label, rightCenterX, ry + 26);
    ctx.restore();

    const count = cfg.slots.length;
    const radius = 64;
    const spacing = count === 2 ? 220 : 202;
    const startX = rightCenterX - ((count - 1) * spacing) / 2;
    const cy = ry + 114;

    for (let c = 0; c < count; c++) {
      const slotIdx = cfg.slots[c];
      const p = xiPlayers[slotIdx];
      const cx = startX + c * spacing;

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = '#090C14';
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = 16;
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = p ? '#FFFFFF' : 'rgba(255,255,255,0.35)';
      ctx.stroke();

      if (p && showPhotos && p.photoUrl) {
        const pImg = imgs.get(p.photoUrl);
        if (pImg) {
          ctx.clip();
          const isJpg = /\.(jpe?g)$/i.test(p.photoUrl);
          if (isJpg) {
            drawCroppedPortrait(ctx, pImg, p.photoUrl, cx - radius, cy - radius, radius * 2, radius * 2);
          } else {
            // Auto-trimmed upper-body portrait fit: fills circle evenly with zero tiny figures!
            const b = getOpaqueBounds(pImg, p.photoUrl);
            // Focus on upper torso/head (square crop anchored at top of head)
            const cropH = Math.min(b.sh, b.sw * 1.12);
            const scale = Math.max((radius * 2) / b.sw, (radius * 2) / cropH) * 0.96;
            const dw = b.sw * scale;
            const dh = b.sh * scale;
            const dx = cx - dw / 2;
            const dy = cy - radius + 6;
            ctx.drawImage(pImg, b.sx, b.sy, b.sw, b.sh, dx, dy, dw, dh);
          }
        }
      } else if (p) {
        ctx.fillStyle = '#F5D061';
        ctx.font = '900 34px "Barlow Condensed", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(p.name.slice(0, 2).toUpperCase(), cx, cy + 12);
      } else {
        ctx.fillStyle = 'rgba(255,255,255,0.35)';
        ctx.font = '800 30px "Barlow Condensed", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`#${slotIdx + 1}`, cx, cy + 12);
      }
      ctx.restore();

      if (p) {
        // Outer slot number badge
        ctx.save();
        const nx = cx - radius * 0.72;
        const ny = cy - radius * 0.72;
        ctx.beginPath();
        ctx.arc(nx, ny, 15, 0, Math.PI * 2);
        ctx.fillStyle = '#F5D061';
        ctx.shadowColor = 'rgba(0,0,0,0.45)';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#090C14';
        ctx.stroke();
        ctx.fillStyle = '#090C14';
        ctx.font = '900 14px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(slotIdx + 1), nx, ny + 1);
        ctx.restore();

        // Outer overseas flight badge
        if (p.isOverseas) {
          ctx.save();
          const fx = cx + radius * 0.72;
          const fy = cy - radius * 0.72;
          ctx.beginPath();
          ctx.arc(fx, fy, 15, 0, Math.PI * 2);
          ctx.fillStyle = '#7C3AED';
          ctx.shadowColor = 'rgba(0,0,0,0.45)';
          ctx.shadowBlur = 8;
          ctx.fill();
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = '#FFFFFF';
          ctx.stroke();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = '700 15px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('✈', fx, fy + 1);
          ctx.restore();
        }
      }

      // Crisp auto-fit nameplate below medallion (never touches adjacent names)
      ctx.save();
      ctx.textAlign = 'center';
      ctx.fillStyle = theme.nameText;
      const label = p ? shortPosterName(p) : `SLOT ${slotIdx + 1}`;
      drawFitText(
        ctx,
        label,
        cx,
        cy + radius + 28,
        spacing - 16,
        24,
        16,
        (sz) => `italic 900 ${sz}px "Barlow Condensed", sans-serif`,
        {
          color: theme.isLightBg ? 'rgba(255,255,255,0.92)' : 'rgba(0,0,0,0.85)',
          width: 5,
        }
      );
      ctx.restore();
    }
  }

  ctx.fillStyle = theme.isLightBg ? 'rgba(15,23,42,0.72)' : 'rgba(255,255,255,0.65)';
  ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('IPL 2027 COMPLETE TEAM & PLAYER EXPLORER', W / 2, H - 30);

  return canvasToPoster(
    canvas,
    `${team.id}-ipl-2027-my-11.jpg`,
    `${team.shortName} IPL 2027 Playing XI`
  );
}

/* ---------- 2. FAST FULL SQUAD POSTER EXPORT (1240×1560) ---------- */
export async function downloadFullSquadPoster(opts: {
  team: Team;
  squad: Player[];
  showPhotos: boolean;
  showPrices: boolean;
}): Promise<GeneratedPoster | null> {
  const { team, squad, showPhotos, showPrices } = opts;
  const theme = POSTER_THEMES[team.id];

  // Sort squad nicely: Captain first, then Batters, WKs, All-rounders, Bowlers (by value)
  const roleOrder: Record<Player['role'], number> = {
    Batter: 1,
    Wicketkeeper: 2,
    'All-rounder': 3,
    Bowler: 4,
  };
  const ordered = [...squad].sort((a, b) => {
    if (a.isCaptain && !b.isCaptain) return -1;
    if (!a.isCaptain && b.isCaptain) return 1;
    if (roleOrder[a.role] !== roleOrder[b.role]) return roleOrder[a.role] - roleOrder[b.role];
    return (b.priceCr ?? 0) - (a.priceCr ?? 0);
  });

  // Preload logo + ALL 25 player photos + fonts in parallel!
  const urls: (string | null | undefined)[] = [`/logos/${team.id}.png`];
  if (showPhotos) {
    ordered.forEach((p) => urls.push(p.photoUrl));
  }
  const [imgs] = await Promise.all([preloadImagesParallel(urls), waitFontsReady()]);

  const cols = 5;
  const rows = Math.max(1, Math.ceil(ordered.length / cols));
  const W = 1240;
  const headerH = 220;
  const footerH = 125;
  const cardW = 216;
  const cardH = 232;
  const gapX = 20;
  const gapY = 20;
  const gridW = cols * cardW + (cols - 1) * gapX;
  const gridH = rows * cardH + (rows - 1) * gapY;
  const H = headerH + gridH + footerH + 40;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // 1. Rich Franchise Gradient Background
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, theme.bgFrom);
  grad.addColorStop(0.55, theme.bgVia);
  grad.addColorStop(1, theme.bgTo);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(W * 0.5, headerH * 0.8, 40, W * 0.5, headerH * 0.8, 720);
  glow.addColorStop(0, 'rgba(255,255,255,0.22)');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Giant Watermark
  ctx.save();
  ctx.fillStyle = theme.watermarkColor;
  ctx.font = 'italic 900 420px "Barlow Condensed", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(team.shortName, W / 2, H * 0.56);
  ctx.restore();

  // 2. Top Header Banner
  const startX = (W - gridW) / 2;
  const logoImg = imgs.get(`/logos/${team.id}.png`);
  if (logoImg) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(startX + 74, 108, 68, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.96)';
    ctx.shadowColor = 'rgba(0,0,0,0.35)';
    ctx.shadowBlur = 20;
    ctx.fill();
    ctx.restore();
    ctx.drawImage(logoImg, startX + 18, 52, 112, 112);
  }

  ctx.save();
  ctx.textAlign = 'left';
  ctx.fillStyle = theme.headingColor;
  ctx.font = 'italic 900 72px "Barlow Condensed", sans-serif';
  ctx.shadowColor = 'rgba(0,0,0,0.32)';
  ctx.shadowBlur = 10;
  ctx.fillText(`${team.shortName} FULL SQUAD`, startX + 168, 102);

  ctx.shadowBlur = 0;
  ctx.fillStyle = theme.isLightBg ? 'rgba(15,23,42,0.85)' : 'rgba(255,255,255,0.85)';
  ctx.font = '800 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`TATA IPL 2027  •  ${team.name.toUpperCase()}`, startX + 170, 140);

  // Right-side summary badge pill in header
  const indianCount = ordered.filter((p) => !p.isOverseas).length;
  const osCount = ordered.length - indianCount;
  const pillW = 310;
  const pillX = startX + gridW - pillW;
  ctx.fillStyle = 'rgba(9,12,20,0.86)';
  drawRoundRect(ctx, pillX, 52, pillW, 112, 20);
  ctx.fill();
  ctx.strokeStyle = 'rgba(245,208,97,0.45)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#F5D061';
  ctx.font = '900 34px "JetBrains Mono", monospace';
  ctx.fillText(`${ordered.length} PLAYERS`, pillX + pillW / 2, 95);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`${indianCount} INDIAN  •  ${osCount} OVERSEAS`, pillX + pillW / 2, 126);
  ctx.fillStyle = '#34D399';
  ctx.font = '700 15px "JetBrains Mono", monospace';
  ctx.fillText(`PURSE LEFT: ₹${team.auction2027.remainingPurseCr.toFixed(2)} Cr`, pillX + pillW / 2, 150);
  ctx.restore();

  // 3. Player Cards Grid (5 columns)
  for (let i = 0; i < ordered.length; i++) {
    const p = ordered[i];
    const r = Math.floor(i / cols);
    const c = i % cols;

    // Center last incomplete row cleanly
    const rowItems = Math.min(cols, ordered.length - r * cols);
    const rowOffsetX = rowItems < cols ? ((cols - rowItems) * (cardW + gapX)) / 2 : 0;

    const x = startX + rowOffsetX + c * (cardW + gapX);
    const y = headerH + r * (cardH + gapY);

    // Card frame
    ctx.save();
    drawRoundRect(ctx, x, y, cardW, cardH, 18);
    ctx.fillStyle = '#0A0D16';
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 16;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = p.isCaptain ? '#F5D061' : 'rgba(255,255,255,0.22)';
    ctx.stroke();
    ctx.restore();

    // Portrait clip area
    const photoH = 164;
    ctx.save();
    drawRoundRect(ctx, x + 2, y + 2, cardW - 4, photoH, [16, 16, 0, 0]);
    ctx.clip();

    // Subtle dark team gradient behind cutout
    const cardGrad = ctx.createLinearGradient(x, y, x, y + photoH);
    cardGrad.addColorStop(0, '#161C2E');
    cardGrad.addColorStop(1, '#090C14');
    ctx.fillStyle = cardGrad;
    ctx.fillRect(x, y, cardW, photoH);

    if (showPhotos && p.photoUrl) {
      const pImg = imgs.get(p.photoUrl);
      if (pImg) {
        drawCroppedPortrait(ctx, pImg, p.photoUrl, x + 6, y + 6, cardW - 12, photoH - 6);
      } else {
        ctx.fillStyle = '#F5D061';
        ctx.font = '900 44px "Barlow Condensed", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(p.name.slice(0, 2).toUpperCase(), x + cardW / 2, y + 102);
      }
    } else {
      ctx.fillStyle = '#F5D061';
      ctx.font = '900 44px "Barlow Condensed", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(p.name.slice(0, 2).toUpperCase(), x + cardW / 2, y + 102);
    }
    ctx.restore();

    // Bottom info strip inside card
    ctx.save();
    ctx.fillStyle = '#070910';
    drawRoundRect(ctx, x + 2, y + photoH, cardW - 4, cardH - photoH - 2, [0, 0, 16, 16]);
    ctx.fill();

    // Player Name (auto-fit font size so long names never clip)
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    const upperName = p.name.toUpperCase();
    let fontSize = 21;
    ctx.font = `900 ${fontSize}px "Barlow Condensed", sans-serif`;
    while (ctx.measureText(upperName).width > cardW - 18 && fontSize > 14) {
      fontSize -= 1;
      ctx.font = `900 ${fontSize}px "Barlow Condensed", sans-serif`;
    }
    ctx.fillText(upperName, x + cardW / 2, y + photoH + 28);

    // Role + Price subline
    const roleTag = roleShortCode(p.role);
    const subline = showPrices && p.priceDisplay ? `${roleTag}  •  ${p.priceDisplay}` : roleTag;
    ctx.fillStyle = '#F5D061';
    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.fillText(subline, x + cardW / 2, y + photoH + 52);
    ctx.restore();

    // Captain Badge (top-left)
    if (p.isCaptain) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(x + 22, y + 22, 14, 0, Math.PI * 2);
      ctx.fillStyle = '#F5D061';
      ctx.fill();
      ctx.strokeStyle = '#090C14';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#090C14';
      ctx.font = '900 14px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('C', x + 22, y + 23);
      ctx.restore();
    }

    // Overseas Flight Badge (top-right)
    if (p.isOverseas) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(x + cardW - 22, y + 22, 14, 0, Math.PI * 2);
      ctx.fillStyle = '#7C3AED';
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✈', x + cardW - 22, y + 23);
      ctx.restore();
    }
  }

  // 4. Footer Composition & Credits Strip
  const footY = headerH + gridH + 28;
  const bat = ordered.filter((p) => p.role === 'Batter').length;
  const wk = ordered.filter((p) => p.role === 'Wicketkeeper').length;
  const ar = ordered.filter((p) => p.role === 'All-rounder').length;
  const bowl = ordered.filter((p) => p.role === 'Bowler').length;

  ctx.save();
  ctx.fillStyle = 'rgba(9,12,20,0.88)';
  drawRoundRect(ctx, startX, footY, gridW, 74, 18);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#F5D061';
  ctx.font = '800 18px "JetBrains Mono", monospace';
  ctx.fillText(
    `BATTERS: ${bat}   •   KEEPERS: ${wk}   •   ALL-ROUNDERS: ${ar}   •   BOWLERS: ${bowl}`,
    startX + 28,
    footY + 34
  );
  ctx.fillStyle = 'rgba(255,255,255,0.72)';
  ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `CAPTAIN: ${team.management.captain}   •   HEAD COACH: ${team.management.headCoach}`,
    startX + 28,
    footY + 58
  );

  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.font = '800 16px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('IPL 2027 EXPLORER', startX + gridW - 28, footY + 45);
  ctx.restore();

  return canvasToPoster(
    canvas,
    `${team.id}-ipl-2027-full-squad.jpg`,
    `${team.shortName} IPL 2027 Full Squad`
  );
}
