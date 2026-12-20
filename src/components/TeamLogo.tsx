import React from 'react';
import type { TeamId } from '../types/ipl';

interface TeamLogoProps {
  teamId: TeamId;
  size?: number;
  className?: string;
}

const TEAM_LOGO_META: Record<
  TeamId,
  { name: string; ring: string; glow: string; src: string }
> = {
  csk: {
    name: 'Chennai Super Kings',
    ring: 'rgba(249, 205, 5, 0.72)',
    glow: 'rgba(249, 205, 5, 0.28)',
    src: '/logos/csk.png',
  },
  dc: {
    name: 'Delhi Capitals',
    ring: 'rgba(59, 130, 246, 0.72)',
    glow: 'rgba(37, 99, 235, 0.28)',
    src: '/logos/dc.png',
  },
  gt: {
    name: 'Gujarat Titans',
    ring: 'rgba(219, 190, 110, 0.75)',
    glow: 'rgba(219, 190, 110, 0.26)',
    src: '/logos/gt.png',
  },
  kkr: {
    name: 'Kolkata Knight Riders',
    ring: 'rgba(242, 192, 41, 0.72)',
    glow: 'rgba(168, 85, 247, 0.30)',
    src: '/logos/kkr.png',
  },
  lsg: {
    name: 'Lucknow Super Giants',
    ring: 'rgba(242, 101, 34, 0.72)',
    glow: 'rgba(242, 101, 34, 0.28)',
    src: '/logos/lsg.png',
  },
  mi: {
    name: 'Mumbai Indians',
    ring: 'rgba(209, 171, 62, 0.75)',
    glow: 'rgba(0, 75, 160, 0.36)',
    src: '/logos/mi.png',
  },
  pbks: {
    name: 'Punjab Kings',
    ring: 'rgba(237, 27, 36, 0.72)',
    glow: 'rgba(237, 27, 36, 0.28)',
    src: '/logos/pbks.png',
  },
  rr: {
    name: 'Rajasthan Royals',
    ring: 'rgba(234, 26, 133, 0.75)',
    glow: 'rgba(234, 26, 133, 0.30)',
    src: '/logos/rr.png',
  },
  rcb: {
    name: 'Royal Challengers Bengaluru',
    ring: 'rgba(212, 175, 55, 0.78)',
    glow: 'rgba(212, 33, 61, 0.32)',
    src: '/logos/rcb.png',
  },
  srh: {
    name: 'Sunrisers Hyderabad',
    ring: 'rgba(242, 101, 34, 0.75)',
    glow: 'rgba(242, 101, 34, 0.30)',
    src: '/logos/srh.png',
  },
};

export const TeamLogo: React.FC<TeamLogoProps> = ({ teamId, size = 64, className = '' }) => {
  const meta = TEAM_LOGO_META[teamId];
  const isCompact = size <= 36;
  const padding = isCompact ? 3 : size >= 90 ? 10 : 6;
  const radius = isCompact ? 'rounded-lg' : size >= 90 ? 'rounded-3xl' : 'rounded-2xl';

  return (
    <div
      style={{
        width: size,
        height: size,
        padding,
        borderColor: meta.ring,
        boxShadow: `0 8px 24px ${meta.glow}, inset 0 1px 0 rgba(255,255,255,0.9)`,
      }}
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden border bg-gradient-to-b from-white via-[#F8FAFC] to-[#ECEFF4] ${radius} ${className}`}
    >
      <img
        src={meta.src}
        alt={`${meta.name} official logo`}
        className="h-full w-full object-contain select-none"
        draggable={false}
        loading="eager"
      />
    </div>
  );
};
