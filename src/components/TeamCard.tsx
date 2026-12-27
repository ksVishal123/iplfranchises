import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Shield, Trophy, Users } from 'lucide-react';
import type { Team } from '../types/ipl';
import { useAdmin } from '../context/AdminContext';
import { TeamLogo } from './TeamLogo';

interface TeamCardProps {
  team: Team;
  index?: number;
}

export const TeamCard: React.FC<TeamCardProps> = ({ team, index = 0 }) => {
  const { getTeamBreakdown } = useAdmin();
  const breakdown = getTeamBreakdown(team.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.35) }}
      whileHover={{ y: -8 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0C101A] shadow-[0_18px_46px_rgba(0,0,0,0.55)] transition-all duration-300"
      style={{
        boxShadow: `0 18px 46px rgba(0,0,0,0.55)`,
      }}
    >
      {/* Dynamic Team Gradient Top Stage */}
      <div
        className="relative overflow-hidden px-6 pb-6 pt-7"
        style={{
          background: `linear-gradient(145deg, ${team.colors.gradientFrom}42 0%, ${team.colors.gradientTo}24 55%, rgba(12,16,26,0.96) 100%)`,
        }}
      >
        {/* Animated floodlight glow on hover */}
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-80"
          style={{ backgroundColor: team.colors.primary }}
        />

        {/* Giant watermark abbreviation */}
        <span
          className="pointer-events-none absolute -bottom-5 right-3 font-display text-8xl font-black italic tracking-tighter opacity-[0.08] transition-transform duration-500 group-hover:scale-110"
          style={{ color: team.colors.secondary }}
        >
          {team.shortName}
        </span>

        {/* Top Bar: Abbreviation + Championship Stars */}
        <div className="relative z-10 flex items-center justify-between">
          <span
            className="inline-flex items-center rounded-full border px-3 py-1 font-display text-xs font-extrabold uppercase tracking-[0.2em]"
            style={{
              borderColor: `${team.colors.secondary}66`,
              backgroundColor: 'rgba(7,8,12,0.65)',
              color: '#FFFFFF',
            }}
          >
            {team.shortName}
          </span>

          {team.history.titles > 0 ? (
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-2.5 py-1 text-[11px] font-bold text-[#FCE588]">
              <Trophy className="h-3.5 w-3.5 text-[#F5D061]" />
              <span>
                {team.history.titles} {team.history.titles === 1 ? 'Title' : 'Titles'}
              </span>
            </div>
          ) : (
            <span className="rounded-full border border-white/10 bg-black/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              2027 Contender
            </span>
          )}
        </div>

        {/* Crest + Team Name */}
        <div className="relative z-10 mt-5 flex items-center gap-4">
          <motion.div
            whileHover={{ rotate: [-2, 3, 0], scale: 1.07 }}
            transition={{ duration: 0.4 }}
            className="shrink-0 drop-shadow-[0_12px_20px_rgba(0,0,0,0.65)]"
          >
            <TeamLogo teamId={team.id} size={74} />
          </motion.div>
          <div className="min-w-0">
            <h3 className="font-display text-3xl font-black uppercase leading-[0.95] tracking-wide text-white transition-colors group-hover:text-[#F5D061]">
              {team.name}
            </h3>
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-300">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
              <span className="truncate">{team.city}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Details Body */}
      <div className="flex flex-1 flex-col justify-between p-6 pt-4">
        <div className="space-y-3.5">
          {/* Home Stadium */}
          <div className="rounded-xl border border-white/8 bg-white/[0.025] px-3.5 py-2.5">
            <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
              Home Fortress
            </span>
            <p className="mt-0.5 truncate text-xs font-semibold text-slate-200">
              {team.homeStadium}
            </p>
          </div>

          {/* 2027 Squad Metrics */}
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-xl border border-white/6 bg-white/[0.02] p-2.5 text-center">
              <Users className="mx-auto mb-1 h-3.5 w-3.5 text-[#F5D061]" />
              <span className="block font-mono-num text-base font-bold text-white">
                {breakdown.total}
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Squad
              </span>
            </div>
            <div className="rounded-xl border border-white/6 bg-white/[0.02] p-2.5 text-center">
              <Shield className="mx-auto mb-1 h-3.5 w-3.5 text-sky-400" />
              <span className="block font-mono-num text-base font-bold text-white">
                {breakdown.overseas}
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Overseas
              </span>
            </div>
            <div className="rounded-xl border border-white/6 bg-white/[0.02] p-2.5 text-center">
              <Trophy className="mx-auto mb-1 h-3.5 w-3.5 text-emerald-400" />
              <span className="block font-mono-num text-base font-bold text-white">
                {team.history.winPercentage}%
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Win %
              </span>
            </div>
          </div>

          {/* Captain Row */}
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">2027 Captain</span>
            <span
              className={`font-semibold ${
                team.management.captainConfirmed ? 'text-white' : 'italic text-amber-300/90'
              }`}
            >
              {team.management.captain}
            </span>
          </div>
        </div>

        {/* Explore Team Button */}
        <Link
          to={`/teams/${team.id}`}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] px-4 py-3 text-xs font-extrabold uppercase tracking-[0.18em] text-white transition-all duration-300 group-hover:border-[#D4AF37] group-hover:bg-gradient-to-r group-hover:from-[#F5D061] group-hover:to-[#D4AF37] group-hover:text-black"
        >
          <span>Explore Team</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
};
