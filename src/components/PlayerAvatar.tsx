import React, { useState } from 'react';
import { Shield, Sparkles } from 'lucide-react';
import type { Player, Team } from '../types/ipl';
import { getCountryFlag } from '../data/database';
import { useAdmin } from '../context/AdminContext';

interface PlayerAvatarProps {
  player: Player;
  team: Team;
  size?: 'sm' | 'md' | 'lg';
}

function getInitials(name: string): string {
  const parts = name.replace(/\(.*?\)/g, '').trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export const PlayerAvatar: React.FC<PlayerAvatarProps> = ({ player, team, size = 'md' }) => {
  const { state } = useAdmin();
  const [imgFailed, setImgFailed] = useState(false);
  const initials = getInitials(player.name);
  const hasPhoto = state.showPlayerPhotos && Boolean(player.photoUrl) && !imgFailed;
  const isFramedCrop = hasPhoto && /\.(jpe?g)$/i.test(player.photoUrl!);

  const heightClass =
    size === 'sm'
      ? 'h-24'
      : size === 'lg'
        ? 'h-72 sm:h-88'
        : hasPhoto
          ? 'h-56'
          : 'h-32';

  const circleSize =
    size === 'sm'
      ? 'h-12 w-12 text-lg'
      : size === 'lg'
        ? 'h-28 w-28 text-5xl'
        : 'h-16 w-16 text-2xl';

  const framedSize =
    size === 'sm'
      ? 'h-16 w-16'
      : size === 'lg'
        ? 'h-48 w-48 sm:h-52 sm:w-52'
        : 'h-32 w-32';

  const accentColor =
    team.colors.primary === '#1B2133' ? team.colors.secondary : team.colors.primary;

  return (
    <div
      className={`relative flex w-full ${heightClass} ${
        hasPhoto && !isFramedCrop ? 'items-end' : 'items-center'
      } justify-center overflow-hidden select-none`}
      style={{
        background: `radial-gradient(circle at 50% 32%, ${team.colors.glow}, rgba(10,13,20,0.97) 74%)`,
      }}
    >
      {/* Stadium floodlight diagonal beam */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage: `linear-gradient(125deg, transparent 26%, ${accentColor}48 48%, transparent 70%)`,
        }}
      />

      {/* Giant subtle watermark team code */}
      <span
        className="pointer-events-none absolute -right-2 -top-3 font-display font-black italic tracking-tighter opacity-[0.09]"
        style={{
          fontSize: size === 'lg' ? '9rem' : size === 'sm' ? '3.5rem' : '5.5rem',
          color: accentColor,
        }}
      >
        {team.shortName}
      </span>

      {hasPhoto ? (
        isFramedCrop ? (
          <div
            className={`relative z-[1] mt-4 ${framedSize} overflow-hidden rounded-2xl border-2 bg-[#0B1020] shadow-[0_14px_34px_rgba(0,0,0,0.75)] transition-transform duration-300 group-hover:scale-105`}
            style={{
              borderColor: `${accentColor}AA`,
              boxShadow: `0 12px 32px rgba(0,0,0,0.75), 0 0 22px ${team.colors.glow}`,
            }}
          >
            <img
              src={player.photoUrl!}
              alt={player.name}
              onError={() => setImgFailed(true)}
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
          </div>
        ) : (
          <img
            src={player.photoUrl!}
            alt={player.name}
            onError={() => setImgFailed(true)}
            loading="lazy"
            className="relative z-[1] h-[94%] w-auto max-w-[92%] object-contain object-bottom drop-shadow-[0_18px_28px_rgba(0,0,0,0.85)] contrast-[1.04] saturate-[1.06] transition-transform duration-500 group-hover:scale-105"
          />
        )
      ) : (
        /* Clean Athletic Monogram Crest Badge when no player photo is set */
        <div
          className={`relative z-[1] my-auto flex ${circleSize} items-center justify-center rounded-2xl border font-display font-black tracking-wider text-white shadow-[0_12px_30px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:scale-105`}
          style={{
            borderColor: `${accentColor}88`,
            background: `linear-gradient(145deg, ${team.colors.gradientFrom}CC 0%, ${team.colors.gradientTo}EE 100%)`,
          }}
        >
          {initials}
        </div>
      )}

      {/* Top left nationality badge */}
      <div className="absolute left-3 top-3 z-10 flex items-center gap-1.5">
        <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/75 px-2.5 py-0.5 text-[11px] font-medium text-white/95 backdrop-blur-md">
          <span>{getCountryFlag(player.country)}</span>
          <span className="hidden sm:inline">{player.country}</span>
        </span>
      </div>

      {/* Top right Captain / Record badges */}
      <div className="absolute right-3 top-3 z-10 flex flex-col items-end gap-1.5">
        {player.isCaptain && (
          <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#F5D061] to-[#D4AF37] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-black shadow-lg">
            <Shield className="h-3 w-3" /> Captain
          </span>
        )}
        {player.isRecordBuy && (
          <span className="inline-flex items-center gap-1 rounded-full border border-[#F5D061]/50 bg-black/75 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FCE588] backdrop-blur-md">
            <Sparkles className="h-3 w-3" /> Record Buy
          </span>
        )}
      </div>

      {/* Smooth studio bottom fade into card body */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-12 bg-gradient-to-t from-[#0D111B] via-[#0D111B]/50 to-transparent" />
    </div>
  );
};
