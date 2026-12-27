import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  Download,
  Plane,
  Plus,
  Shield,
  Trash2,
  Wand2,
  X,
  Zap,
} from 'lucide-react';
import type { Player, Team, TeamId } from '../types/ipl';
import { useAdmin } from '../context/AdminContext';
import { getCountryFlag } from '../data/database';
import { TeamLogo } from './TeamLogo';

interface PlayingXIBuilderProps {
  team: Team;
  squad: Player[];
}

interface PosterTheme {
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

const POSTER_THEMES: Record<TeamId, PosterTheme> = {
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

const ROW_CONFIG = [
  { label: 'OPENERS', slots: [0, 1] },
  { label: 'TOP ORDER', slots: [2, 3, 4] },
  { label: 'MIDDLE ORDER', slots: [5, 6, 7] },
  { label: 'LOWER ORDER', slots: [8, 9, 10] },
];

function shortPosterName(p: Player): string {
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

function loadImg(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export const PlayingXIBuilder: React.FC<PlayingXIBuilderProps> = ({ team, squad }) => {
  const {
    state,
    getTeamPlayingXI,
    togglePlayingXIPlayer,
    setImpactPlayer,
    movePlayingXIPlayer,
    autoPickPlayingXI,
    clearPlayingXI,
  } = useAdmin();

  const [notice, setNotice] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [activeSlotPicker, setActiveSlotPicker] = useState<number | 'impact' | null>(null);

  const saved = getTeamPlayingXI(team.id);
  const theme = POSTER_THEMES[team.id];

  const squadMap = useMemo(() => {
    const m = new Map<string, Player>();
    squad.forEach((p) => m.set(p.id, p));
    return m;
  }, [squad]);

  const xiPlayers = useMemo(
    () => saved.xi.map((id) => squadMap.get(id)).filter((p): p is Player => Boolean(p)),
    [saved.xi, squadMap]
  );

  const impactPlayer = saved.impactPlayerId ? squadMap.get(saved.impactPlayerId) ?? null : null;

  // Featured hero player on the left side of the poster (Captain -> first XI player -> top squad player)
  const heroPlayer = useMemo(() => {
    return (
      xiPlayers.find((p) => p.isCaptain) ??
      squad.find((p) => p.isCaptain) ??
      xiPlayers[0] ??
      squad[0] ??
      null
    );
  }, [xiPlayers, squad]);

  const xiStats = useMemo(() => {
    return {
      count: xiPlayers.length,
      os: xiPlayers.filter((p) => p.isOverseas).length,
      wk: xiPlayers.filter((p) => p.role === 'Wicketkeeper').length,
      bat: xiPlayers.filter((p) => p.role === 'Batter').length,
      ar: xiPlayers.filter((p) => p.role === 'All-rounder').length,
      bowl: xiPlayers.filter((p) => p.role === 'Bowler').length,
    };
  }, [xiPlayers]);

  const handleToggle = (playerId: string) => {
    const res = togglePlayingXIPlayer(team.id, playerId);
    if (!res.ok && res.reason) {
      setNotice(res.reason);
      setTimeout(() => setNotice(null), 3500);
    } else {
      setNotice(null);
    }
  };

  const handleCopyXI = async () => {
    const lines = [
      `🏏 ${team.name} — MY IPL 2027 PLAYING XI`,
      ...xiPlayers.map(
        (p, i) =>
          `${i + 1}. ${p.name}${p.isCaptain ? ' (C)' : ''}${p.role === 'Wicketkeeper' ? ' (WK)' : ''}${p.isOverseas ? ' ✈️' : ''}`
      ),
    ];
    if (impactPlayer) {
      lines.push(`⚡ Impact Player: ${impactPlayer.name}${impactPlayer.isOverseas ? ' ✈️' : ''}`);
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  // Native HD 1080x1320 Poster PNG Generator matching the exact visual graphic layout
  const handleDownloadPoster = async () => {
    setDownloading(true);
    try {
      const W = 1080;
      const H = 1320;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // 1. Vibrant Team Gradient Background
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, theme.bgFrom);
      grad.addColorStop(0.55, theme.bgVia);
      grad.addColorStop(1, theme.bgTo);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Soft radial spotlight behind hero & formation
      const glow = ctx.createRadialGradient(W * 0.65, H * 0.45, 40, W * 0.65, H * 0.45, 580);
      glow.addColorStop(0, 'rgba(255,255,255,0.20)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // Giant Watermark Team ShortName
      ctx.save();
      ctx.fillStyle = theme.watermarkColor;
      ctx.font = 'italic 900 320px "Barlow Condensed", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(team.shortName, W * 0.62, H * 0.62);
      ctx.restore();

      // 2. Top Header Title
      ctx.save();
      ctx.font = 'italic 900 68px "Barlow Condensed", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = theme.headingColor;
      ctx.shadowColor = 'rgba(0,0,0,0.35)';
      ctx.shadowBlur = 12;
      ctx.fillText(`${team.shortName} MY PLAYING XI`, W * 0.56, 86);
      ctx.font = '800 24px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = theme.isLightBg ? 'rgba(15,23,42,0.75)' : 'rgba(255,255,255,0.75)';
      ctx.shadowBlur = 0;
      ctx.fillText(`TATA IPL 2027  •  ${team.name.toUpperCase()}`, W * 0.56, 122);
      ctx.restore();

      // 3. Left Column: Official Team Logo + Featured Captain Cutout
      const logoImg = await loadImg(`/logos/${team.id}.png`);
      if (logoImg) {
        // White medallion behind logo
        ctx.save();
        ctx.beginPath();
        ctx.arc(205, 200, 96, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.95)';
        ctx.shadowColor = 'rgba(0,0,0,0.35)';
        ctx.shadowBlur = 24;
        ctx.fill();
        ctx.restore();
        ctx.drawImage(logoImg, 127, 122, 156, 156);
      }

      if (heroPlayer && state.showPlayerPhotos && heroPlayer.photoUrl) {
        const heroImg = await loadImg(heroPlayer.photoUrl);
        if (heroImg) {
          const targetH = 520;
          const targetW = (heroImg.width / heroImg.height) * targetH;
          const drawX = Math.max(16, 205 - targetW / 2);
          ctx.save();
          ctx.shadowColor = 'rgba(0,0,0,0.45)';
          ctx.shadowBlur = 28;
          ctx.drawImage(heroImg, drawX, 340, targetW, targetH);
          ctx.restore();
        }
      }

      // Left bottom Captain & Impact Sub card
      ctx.save();
      ctx.fillStyle = 'rgba(9,11,18,0.84)';
      ctx.beginPath();
      ctx.roundRect(44, 895, 322, 118, 22);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.18)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#F5D061';
      ctx.font = '800 18px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('2027 LEADER', 205, 932);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 34px "Barlow Condensed", sans-serif';
      ctx.fillText((heroPlayer?.name ?? team.management.captain).toUpperCase(), 205, 976);
      ctx.restore();

      if (impactPlayer) {
        ctx.save();
        ctx.fillStyle = 'rgba(9,11,18,0.88)';
        ctx.beginPath();
        ctx.roundRect(44, 1038, 322, 130, 22);
        ctx.fill();
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.fillStyle = '#38BDF8';
        ctx.font = '800 18px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('⚡ IMPACT PLAYER', 205, 1076);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '900 34px "Barlow Condensed", sans-serif';
        ctx.fillText(impactPlayer.name.toUpperCase(), 205, 1122);
        ctx.fillStyle = 'rgba(255,255,255,0.68)';
        ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(impactPlayer.role.toUpperCase(), 205, 1148);
        ctx.restore();
      }

      // 4. Right Column: 4 Formation Rows (OPENERS / TOP ORDER / MIDDLE ORDER / LOWER ORDER)
      const rowY = [215, 480, 745, 1010];
      const rightCenterX = 720;

      for (let r = 0; r < ROW_CONFIG.length; r++) {
        const cfg = ROW_CONFIG[r];
        const y = rowY[r];

        // Angled Ribbon Header
        ctx.save();
        ctx.fillStyle = theme.ribbonBg;
        ctx.beginPath();
        ctx.roundRect(rightCenterX - 150, y - 48, 300, 38, 8);
        ctx.fill();
        ctx.fillStyle = theme.ribbonText;
        ctx.font = 'italic 900 25px "Barlow Condensed", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(cfg.label, rightCenterX, y - 21);
        ctx.restore();

        const count = cfg.slots.length;
        const spacing = count === 2 ? 225 : 210;
        const startX = rightCenterX - ((count - 1) * spacing) / 2;

        for (let c = 0; c < count; c++) {
          const slotIdx = cfg.slots[c];
          const p = xiPlayers[slotIdx];
          const cx = startX + c * spacing;
          const cy = y + 72;
          const radius = 68;

          // Dark circular medallion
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

          if (p && state.showPlayerPhotos && p.photoUrl) {
            const pImg = await loadImg(p.photoUrl);
            if (pImg) {
              ctx.clip();
              // Draw headshot zoomed slightly nicely in circle
              const isJpg = /\.(jpe?g)$/i.test(p.photoUrl);
              if (isJpg) {
                ctx.drawImage(pImg, cx - radius, cy - radius, radius * 2, radius * 2);
              } else {
                const scale = (radius * 2.15) / Math.min(pImg.width, pImg.height);
                const dw = pImg.width * scale;
                const dh = pImg.height * scale;
                ctx.drawImage(pImg, cx - dw / 2, cy - radius + 4, dw, dh);
              }
            }
          } else if (p) {
            ctx.fillStyle = '#F5D061';
            ctx.font = '900 36px "Barlow Condensed", sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(p.name.slice(0, 2).toUpperCase(), cx, cy + 12);
          } else {
            ctx.fillStyle = 'rgba(255,255,255,0.35)';
            ctx.font = '800 32px "Barlow Condensed", sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`#${slotIdx + 1}`, cx, cy + 12);
          }
          ctx.restore();

          // Outer Slot Number & Overseas Flight Badges on downloaded poster (zero clipping)
          if (p) {
            // Top-left gold slot number badge
            ctx.save();
            const nx = cx - radius * 0.72;
            const ny = cy - radius * 0.72;
            ctx.beginPath();
            ctx.arc(nx, ny, 16, 0, Math.PI * 2);
            ctx.fillStyle = '#F5D061';
            ctx.shadowColor = 'rgba(0,0,0,0.45)';
            ctx.shadowBlur = 8;
            ctx.fill();
            ctx.lineWidth = 2.5;
            ctx.strokeStyle = '#090C14';
            ctx.stroke();
            ctx.fillStyle = '#090C14';
            ctx.font = '900 15px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(slotIdx + 1), nx, ny + 1);
            ctx.restore();

            // Top-right purple overseas flight badge
            if (p.isOverseas) {
              ctx.save();
              const fx = cx + radius * 0.72;
              const fy = cy - radius * 0.72;
              ctx.beginPath();
              ctx.arc(fx, fy, 16, 0, Math.PI * 2);
              ctx.fillStyle = '#7C3AED';
              ctx.shadowColor = 'rgba(0,0,0,0.45)';
              ctx.shadowBlur = 8;
              ctx.fill();
              ctx.lineWidth = 2.5;
              ctx.strokeStyle = '#FFFFFF';
              ctx.stroke();
              ctx.fillStyle = '#FFFFFF';
              ctx.font = '700 16px sans-serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText('✈', fx, fy + 1);
              ctx.restore();
            }
          }

          // Nameplate below medallion
          ctx.save();
          ctx.textAlign = 'center';
          ctx.font = 'italic 900 24px "Barlow Condensed", sans-serif';
          const label = p ? shortPosterName(p) : `SLOT ${slotIdx + 1}`;
          ctx.lineWidth = 5;
          ctx.strokeStyle = theme.isLightBg ? 'rgba(255,255,255,0.92)' : 'rgba(0,0,0,0.85)';
          ctx.strokeText(label, cx, cy + radius + 28);
          ctx.fillStyle = theme.nameText;
          ctx.fillText(label, cx, cy + radius + 28);
          ctx.restore();
        }
      }

      // Footer branding strip
      ctx.fillStyle = theme.isLightBg ? 'rgba(15,23,42,0.72)' : 'rgba(255,255,255,0.65)';
      ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('IPL 2027 COMPLETE TEAM & PLAYER EXPLORER', W / 2, H - 30);

      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `${team.id}-ipl-2027-my-11.png`;
      a.click();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* ACTION & IPL RULES HEADER BAR */}
      <div className="glass-panel-gold rounded-3xl p-4 sm:p-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-xl bg-[#D4AF37]/20 px-3 py-1.5 font-mono-num text-xs font-black text-[#FCE588]">
              XI: {xiStats.count}/11
            </span>
            <span
              className={`rounded-xl px-3 py-1.5 font-mono-num text-xs font-black ${
                xiStats.os >= 4
                  ? 'bg-amber-500/20 text-amber-300'
                  : 'bg-purple-500/20 text-purple-200'
              }`}
            >
              Overseas: {xiStats.os}/4
            </span>
            <span className="rounded-xl bg-white/[0.06] px-2.5 py-1.5 font-mono-num text-[11px] font-bold text-slate-300">
              BAT {xiStats.bat} · WK {xiStats.wk} · AR {xiStats.ar} · BOWL {xiStats.bowl}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => autoPickPlayingXI(team.id)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FCE588] to-[#D4AF37] px-4 py-2 text-xs font-black uppercase tracking-wider text-black shadow-lg hover:brightness-110"
            >
              <Wand2 className="h-3.5 w-3.5" /> Auto-Pick Best 11
            </button>
            <button
              type="button"
              disabled={downloading || xiPlayers.length === 0}
              onClick={handleDownloadPoster}
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/45 bg-emerald-500/20 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-emerald-200 hover:bg-emerald-500/30 disabled:opacity-40"
            >
              <Download className="h-3.5 w-3.5" />
              {downloading ? 'Rendering...' : 'Download Poster PNG'}
            </button>
            <button
              type="button"
              disabled={xiPlayers.length === 0}
              onClick={handleCopyXI}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:border-[#D4AF37]/50 disabled:opacity-40"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied!' : 'Copy XI'}
            </button>
            <button
              type="button"
              disabled={xiPlayers.length === 0 && !impactPlayer}
              onClick={() => clearPlayingXI(team.id)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400/35 bg-rose-500/12 px-3 py-2 text-xs font-bold uppercase tracking-wider text-rose-200 hover:bg-rose-500/25 disabled:opacity-40"
            >
              <Trash2 className="h-3.5 w-3.5" /> Clear
            </button>
          </div>
        </div>

        {notice && (
          <div className="mt-3 flex items-center gap-2 rounded-xl border border-amber-400/40 bg-amber-500/15 px-4 py-2 text-xs font-semibold text-amber-200">
            <AlertCircle className="h-4 w-4 shrink-0 text-amber-300" />
            <span>{notice}</span>
          </div>
        )}
      </div>

      {/* BROADCAST VISUAL PLAYING XI POSTER (EXACT OPENERS / TOP / MIDDLE / LOWER ORDER LAYOUT) */}
      <div
        className="relative overflow-hidden rounded-[2rem] border-2 shadow-[0_28px_80px_rgba(0,0,0,0.75)]"
        style={{
          background: `linear-gradient(140deg, ${theme.bgFrom} 0%, ${theme.bgVia} 52%, ${theme.bgTo} 100%)`,
          borderColor: theme.isLightBg ? 'rgba(255,255,255,0.65)' : 'rgba(245,208,97,0.38)',
        }}
      >
        {/* Subtle giant watermark crest text */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
          aria-hidden="true"
        >
          <span
            className="font-display text-[16rem] font-black italic leading-none tracking-tighter sm:text-[24rem]"
            style={{ color: theme.watermarkColor }}
          >
            {team.shortName}
          </span>
        </div>

        {/* Radial studio highlight */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 68% 42%, rgba(255,255,255,0.22) 0%, transparent 60%)',
          }}
        />

        <div className="relative z-10 p-5 sm:p-8 lg:p-10">
          {/* Poster Top Headline */}
          <div className="mb-7 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-3.5">
              <TeamLogo teamId={team.id} size={62} />
              <div>
                <h3
                  className="font-display text-4xl font-black italic uppercase leading-none tracking-tight drop-shadow sm:text-5xl"
                  style={{ color: theme.headingColor }}
                >
                  {team.shortName} MY PLAYING XI
                </h3>
                <p
                  className="mt-1 text-xs font-extrabold uppercase tracking-[0.22em]"
                  style={{
                    color: theme.isLightBg ? 'rgba(15,23,42,0.75)' : 'rgba(255,255,255,0.78)',
                  }}
                >
                  TATA IPL 2027 · CLICK ANY CIRCLE TO PICK OR CHANGE PLAYER
                </p>
              </div>
            </div>

            <span
              className="rounded-full px-4 py-1.5 font-display text-sm font-black italic uppercase tracking-[0.18em] shadow-lg"
              style={{ backgroundColor: theme.ribbonBg, color: theme.ribbonText }}
            >
              {xiStats.count === 11 ? 'XI LOCKED READY' : `${11 - xiStats.count} SLOTS OPEN`}
            </span>
          </div>

          {/* Poster 2-Column Broadcast Layout: Left Hero Captain + Right 4 Formation Rows */}
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* LEFT HERO COLUMN (Logo + Featured Captain Cutout + Impact Sub) */}
            <div className="flex flex-col items-center lg:col-span-4">
              <div className="relative flex w-full max-w-[300px] flex-col items-center">
                {/* Featured Captain / Star Cutout */}
                <div className="relative flex h-72 w-full items-end justify-center sm:h-88">
                  {heroPlayer && state.showPlayerPhotos && heroPlayer.photoUrl ? (
                    <img
                      src={heroPlayer.photoUrl}
                      alt={heroPlayer.name}
                      className="h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_22px_28px_rgba(0,0,0,0.55)]"
                    />
                  ) : (
                    <div className="mb-6">
                      <TeamLogo teamId={team.id} size={150} />
                    </div>
                  )}
                </div>

                {/* Leader Banner Plate */}
                <div className="w-full rounded-2xl border border-white/20 bg-[#090C14]/90 px-4 py-3 text-center shadow-2xl backdrop-blur-md">
                  <span className="block text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#F5D061]">
                    {heroPlayer?.isCaptain ? '2027 FRANCHISE CAPTAIN' : 'FEATURED STAR'}
                  </span>
                  <p className="mt-0.5 font-display text-2xl font-black uppercase tracking-wide text-white">
                    {heroPlayer?.name ?? team.management.captain}
                  </p>
                </div>

                {/* Impact Player Slot */}
                <button
                  type="button"
                  onClick={() => setActiveSlotPicker('impact')}
                  className="mt-3 flex w-full items-center justify-between gap-3 rounded-2xl border border-sky-400/50 bg-[#090C14]/88 px-4 py-2.5 text-left shadow-xl transition-transform hover:scale-[1.02]"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sky-400/50 bg-sky-500/20 text-sky-300">
                      <Zap className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[9px] font-extrabold uppercase tracking-[0.2em] text-sky-300">
                        IMPACT PLAYER (12TH)
                      </span>
                      <span className="block truncate font-display text-lg font-black uppercase text-white">
                        {impactPlayer ? impactPlayer.name : 'Tap to set Impact Sub'}
                      </span>
                    </div>
                  </div>
                  <Plus className="h-4 w-4 shrink-0 text-sky-300" />
                </button>
              </div>
            </div>

            {/* RIGHT FORMATION COLUMN: OPENERS -> TOP ORDER -> MIDDLE ORDER -> LOWER ORDER */}
            <div className="space-y-6 lg:col-span-8">
              {ROW_CONFIG.map((row) => (
                <div key={row.label} className="flex flex-col items-center">
                  {/* Angled Broadcast Section Ribbon */}
                  <div
                    className="mb-3.5 -skew-x-12 rounded-md px-6 py-1 shadow-lg"
                    style={{ backgroundColor: theme.ribbonBg }}
                  >
                    <span
                      className="block skew-x-12 font-display text-lg font-black italic uppercase tracking-[0.18em] sm:text-xl"
                      style={{ color: theme.ribbonText }}
                    >
                      {row.label}
                    </span>
                  </div>

                  {/* Circular Player Medallions Row */}
                  <div className="flex flex-wrap items-start justify-center gap-5 sm:gap-7">
                    {row.slots.map((slotIdx) => {
                      const p = xiPlayers[slotIdx];
                      const isJpg = Boolean(p?.photoUrl && /\.(jpe?g)$/i.test(p.photoUrl));

                      return (
                        <div key={slotIdx} className="flex w-28 flex-col items-center sm:w-32">
                          <div className="relative h-24 w-24 sm:h-28 sm:w-28">
                            <button
                              type="button"
                              onClick={() => setActiveSlotPicker(slotIdx)}
                              className="group relative flex h-full w-full items-end justify-center overflow-hidden rounded-full border-[3.5px] bg-[#090C14] shadow-[0_14px_30px_rgba(0,0,0,0.48)] transition-all hover:scale-105"
                              style={{
                                borderColor: p ? '#FFFFFF' : 'rgba(255,255,255,0.4)',
                              }}
                              title={p ? `Change ${p.name} (#${slotIdx + 1})` : `Pick player #${slotIdx + 1}`}
                            >
                              {p ? (
                                state.showPlayerPhotos && p.photoUrl ? (
                                  <img
                                    src={p.photoUrl}
                                    alt={p.name}
                                    className={
                                      isJpg
                                        ? 'h-full w-full object-cover object-top'
                                        : 'h-[96%] w-auto max-w-none object-contain object-bottom pt-1'
                                    }
                                  />
                                ) : (
                                  <span className="my-auto font-display text-3xl font-black text-[#F5D061]">
                                    {p.name.slice(0, 2).toUpperCase()}
                                  </span>
                                )
                              ) : (
                                <div className="my-auto flex flex-col items-center text-white/55 group-hover:text-[#F5D061]">
                                  <Plus className="h-6 w-6" />
                                  <span className="font-mono-num text-[10px] font-bold">
                                    #{slotIdx + 1}
                                  </span>
                                </div>
                              )}
                            </button>

                            {/* Floating outer-rim slot number badge (never clipped!) */}
                            {p && (
                              <span className="pointer-events-none absolute -left-0.5 -top-0.5 z-20 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#090C14] bg-[#F5D061] font-mono-num text-[11px] font-black leading-none text-black shadow-md">
                                {slotIdx + 1}
                              </span>
                            )}

                            {/* Floating outer-rim overseas flight badge (never clipped!) */}
                            {p?.isOverseas && (
                              <span
                                className="pointer-events-none absolute -right-0.5 -top-0.5 z-20 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#7C3AED] text-white shadow-md"
                                title="Overseas Player"
                              >
                                <Plane className="h-3.5 w-3.5" />
                              </span>
                            )}
                          </div>

                          {/* Crisp Bold Poster Nameplate */}
                          <span
                            className="mt-2 text-center font-display text-base font-black italic uppercase leading-tight tracking-wide sm:text-lg"
                            style={{
                              color: theme.nameText,
                              textShadow: theme.isLightBg
                                ? '0 1px 0 rgba(255,255,255,0.95), 0 0 8px rgba(255,255,255,0.8)'
                                : '0 2px 8px rgba(0,0,0,0.85)',
                            }}
                          >
                            {p ? shortPosterName(p) : `Pick #${slotIdx + 1}`}
                          </span>

                          {/* Quick batting order reorder arrows on filled slots */}
                          {p && (
                            <div className="mt-1 flex items-center gap-1">
                              <button
                                type="button"
                                disabled={slotIdx === 0}
                                onClick={() => movePlayingXIPlayer(team.id, p.id, 'up')}
                                className="rounded bg-black/55 p-0.5 text-white/80 hover:bg-black hover:text-[#F5D061] disabled:opacity-25"
                                title="Move earlier"
                              >
                                <ArrowUp className="h-3 w-3" />
                              </button>
                              <button
                                type="button"
                                disabled={slotIdx === xiPlayers.length - 1}
                                onClick={() => movePlayingXIPlayer(team.id, p.id, 'down')}
                                className="rounded bg-black/55 p-0.5 text-white/80 hover:bg-black hover:text-[#F5D061] disabled:opacity-25"
                                title="Move later"
                              >
                                <ArrowDown className="h-3 w-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleToggle(p.id)}
                                className="rounded bg-black/55 p-0.5 text-rose-300 hover:bg-rose-600 hover:text-white"
                                title="Remove from XI"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* QUICK TAP SQUAD PICKER BELOW THE POSTER */}
      <div className="glass-panel rounded-3xl p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="font-display text-2xl font-black uppercase text-white">
              Tap Any {team.shortName} Player To Add / Remove From Your 11
            </h4>
            <p className="text-xs text-slate-400">
              Your graphic poster above updates live as you pick players.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {squad.map((p) => {
            const xiIndex = saved.xi.indexOf(p.id);
            const inXI = xiIndex !== -1;
            const isImpact = saved.impactPlayerId === p.id;
            const osBlocked = !inXI && p.isOverseas && xiStats.os >= 4;

            return (
              <div
                key={p.id}
                onClick={() => handleToggle(p.id)}
                className={`flex cursor-pointer items-center justify-between gap-2.5 rounded-2xl border p-2.5 transition-all ${
                  inXI
                    ? 'border-[#F5D061] bg-[#D4AF37]/15'
                    : isImpact
                      ? 'border-sky-400/60 bg-sky-500/12'
                      : osBlocked
                        ? 'border-white/5 bg-white/[0.015] opacity-40'
                        : 'border-white/10 bg-[#0C101A] hover:border-white/25'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-white/15 bg-black/60">
                    {state.showPlayerPhotos && p.photoUrl ? (
                      <img
                        src={p.photoUrl}
                        alt={p.name}
                        className="h-full w-full object-contain object-bottom"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center font-display text-xs font-black text-slate-300">
                        {p.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    {inXI && (
                      <span className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#F5D061] font-mono-num text-[9px] font-black text-black">
                        {xiIndex + 1}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="flex items-center gap-1 truncate text-sm font-bold text-white">
                      <span className="truncate">{p.name}</span>
                      {p.isCaptain && <Shield className="h-3 w-3 shrink-0 text-[#F5D061]" />}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {getCountryFlag(p.country)} {p.role}
                      {p.isOverseas ? ' · OS' : ''}
                    </p>
                  </div>
                </div>

                <div
                  className="flex shrink-0 items-center gap-1"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => setImpactPlayer(team.id, p.id)}
                    className={`rounded-md border px-2 py-1 text-[10px] font-black uppercase ${
                      isImpact
                        ? 'border-sky-300 bg-sky-400 text-black'
                        : 'border-white/12 bg-white/[0.04] text-slate-400 hover:text-sky-300'
                    }`}
                    title="Set as Impact Player"
                  >
                    IP
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggle(p.id)}
                    className={`flex h-7 w-7 items-center justify-center rounded-md border ${
                      inXI
                        ? 'border-[#F5D061] bg-[#F5D061] text-black'
                        : 'border-white/15 bg-white/[0.04] text-slate-300 hover:border-[#F5D061]'
                    }`}
                  >
                    {inXI ? <Check className="h-3.5 w-3.5 stroke-[3]" /> : <Plus className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SLOT PICKER MODAL WHEN CLICKING ANY CIRCLE ON THE POSTER */}
      {activeSlotPicker !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 px-4 backdrop-blur-md"
          onClick={() => setActiveSlotPicker(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[82vh] w-full max-w-lg overflow-hidden rounded-3xl border border-[#D4AF37]/45 bg-[#0C101A] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <h4 className="font-display text-2xl font-black uppercase text-white">
                  {activeSlotPicker === 'impact'
                    ? 'Select Impact Player (12th)'
                    : `Pick Player For Slot #${activeSlotPicker + 1}`}
                </h4>
                <p className="text-xs text-slate-400">
                  {team.name} · Overseas used: {xiStats.os}/4
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveSlotPicker(null)}
                className="rounded-lg border border-white/10 p-1.5 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[64vh] space-y-1.5 overflow-y-auto p-4">
              {squad.map((p) => {
                const inXI = saved.xi.includes(p.id);
                const isImpact = saved.impactPlayerId === p.id;
                const osBlocked = activeSlotPicker !== 'impact' && !inXI && p.isOverseas && xiStats.os >= 4;

                return (
                  <button
                    key={p.id}
                    type="button"
                    disabled={osBlocked}
                    onClick={() => {
                      if (activeSlotPicker === 'impact') {
                        setImpactPlayer(team.id, p.id);
                      } else {
                        handleToggle(p.id);
                      }
                      setActiveSlotPicker(null);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                      (activeSlotPicker === 'impact' && isImpact) || (activeSlotPicker !== 'impact' && inXI)
                        ? 'border-[#F5D061] bg-[#D4AF37]/15'
                        : 'border-white/8 bg-white/[0.02] hover:border-[#D4AF37]/45 hover:bg-white/[0.06] disabled:opacity-35'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 overflow-hidden rounded-full border border-white/15 bg-black/60">
                        {state.showPlayerPhotos && p.photoUrl ? (
                          <img
                            src={p.photoUrl}
                            alt={p.name}
                            className="h-full w-full object-contain object-bottom"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center font-display text-xs font-bold text-slate-300">
                            {p.name.slice(0, 2).toUpperCase()}
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">{p.name}</p>
                        <p className="text-xs text-slate-400">
                          {getCountryFlag(p.country)} {p.role} · {p.roleDetail}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F5D061]">
                      {activeSlotPicker === 'impact'
                        ? isImpact
                          ? 'Selected'
                          : 'Set IP'
                        : inXI
                          ? 'In XI (Remove)'
                          : 'Select'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
