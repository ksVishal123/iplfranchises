import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Globe,
  Plane,
  Shield,
  Sparkles,
  Tag,
} from 'lucide-react';
import { getCountryFlag } from '../data/database';
import { useAdmin } from '../context/AdminContext';
import { PlayerAvatar } from '../components/PlayerAvatar';
import { TeamLogo } from '../components/TeamLogo';
import { PlayerCard } from '../components/PlayerCard';

export const PlayerDetailPage: React.FC = () => {
  const { playerId } = useParams<{ playerId: string }>();
  const {
    state,
    getPlayer,
    getTeam,
    isPlayerEnabled,
    isTeamEnabled,
    getVisiblePlayersForTeam,
  } = useAdmin();
  const player = getPlayer(playerId);

  if (!player || !state.showTeamPlayers || !isPlayerEnabled(player.id) || !isTeamEnabled(player.teamId)) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#07080C] px-4 pt-24 text-center">
        <h1 className="font-display text-5xl font-black uppercase text-white">
          Player Unavailable
        </h1>
        <p className="mt-2 text-slate-400">
          This player profile is currently unavailable.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            to="/players"
            className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-3 text-xs font-black uppercase tracking-widest text-black"
          >
            <ArrowLeft className="h-4 w-4" /> Browse Players
          </Link>
        </div>
      </div>
    );
  }

  const team = getTeam(player.teamId)!;
  const teammates = getVisiblePlayersForTeam(player.teamId)
    .filter((p) => p.id !== player.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-[#07080C] pb-20 pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <Link to="/players" className="inline-flex items-center gap-1 hover:text-[#F5D061]">
            <ArrowLeft className="h-3.5 w-3.5" /> Complete Player Explorer
          </Link>
          <span>/</span>
          <Link to={`/teams/${team.id}`} className="hover:text-[#F5D061]">
            {team.name}
          </Link>
          <span>/</span>
          <span className="text-white">{player.name}</span>
        </div>

        {/* Main Player Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="overflow-hidden rounded-3xl border border-white/12 bg-[#0C101A] shadow-[0_24px_70px_rgba(0,0,0,0.75)]"
        >
          <div
            className="grid grid-cols-1 lg:grid-cols-12"
            style={{
              background: `radial-gradient(60% 90% at 18% 20%, ${team.colors.glow}, transparent 65%)`,
            }}
          >
            {/* Left Portrait Stage */}
            <div className="relative border-b border-white/10 lg:col-span-5 lg:border-b-0 lg:border-r">
              <PlayerAvatar player={player} team={team} size="lg" />
              <div className="border-t border-white/8 bg-[#0A0D16] px-6 py-4">
                <div className="flex items-center justify-between">
                  <Link
                    to={`/teams/${team.id}`}
                    className="group flex items-center gap-3"
                  >
                    <TeamLogo teamId={team.id} size={46} />
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                        IPL 2027 Franchise
                      </span>
                      <span className="font-display text-xl font-extrabold uppercase text-white group-hover:text-[#F5D061]">
                        {team.name}
                      </span>
                    </div>
                  </Link>
                  <Link
                    to={`/teams/${team.id}`}
                    className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-300 hover:border-[#D4AF37]/50 hover:text-[#F5D061]"
                  >
                    Team Page
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Comprehensive Details */}
            <div className="p-6 sm:p-10 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#FCE588]">
                  <Tag className="h-3.5 w-3.5" /> {player.acquisitionType}
                  {player.tradedFrom ? ` from ${player.tradedFrom}` : ''}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 text-xs font-semibold text-slate-200">
                  {player.isOverseas ? (
                    <>
                      <Plane className="h-3.5 w-3.5 text-purple-300" /> Overseas Player
                    </>
                  ) : (
                    <>
                      <Globe className="h-3.5 w-3.5 text-emerald-300" /> Indian Domestic / Capped
                    </>
                  )}
                </span>
                {player.isCaptain && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FCE588] to-[#D4AF37] px-3 py-1 text-xs font-black uppercase tracking-wider text-black">
                    <Shield className="h-3.5 w-3.5" /> Confirmed 2027 Captain
                  </span>
                )}
              </div>

              <h1 className="mt-4 font-display text-5xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-6xl">
                {player.name}
              </h1>

              <p className="mt-2 flex items-center gap-2 text-base font-semibold text-slate-300">
                <span>{getCountryFlag(player.country)}</span>
                <span>{player.country}</span>
                <span className="text-slate-600">•</span>
                <span className="text-[#F5D061]">{player.role}</span>
                <span className="text-slate-600">•</span>
                <span className="text-slate-400">{player.roleDetail}</span>
              </p>

              {player.isRecordBuy && (
                <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#F5D061]/45 bg-[#D4AF37]/15 px-4 py-2.5 text-xs font-bold text-[#FCE588]">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#F5D061]" />
                  <span>{player.isRecordBuy}</span>
                </div>
              )}

              {/* Structured Attribute Grid */}
              <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 p-4">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                    IPL 2027 Contract / Acquisition Price
                  </span>
                  <span className="mt-1 block font-mono-num text-3xl font-black text-[#F5D061]">
                    {state.showPrices ? player.priceDisplay : 'Hidden'}
                  </span>
                  <span className="mt-1 block text-xs text-slate-300">
                    Status: {player.acquisitionType}
                    {player.tradedFrom ? ` (Traded from ${player.tradedFrom})` : ''}
                  </span>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                    Playing Role Classification
                  </span>
                  <span className="mt-1 block font-display text-2xl font-extrabold uppercase text-white">
                    {player.role}
                  </span>
                  <span className="mt-1 block text-xs text-slate-400">{player.roleDetail}</span>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                    Batting Style
                  </span>
                  <span className="mt-1 block text-base font-bold text-white">
                    {player.battingStyle}
                  </span>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                    Bowling Style
                  </span>
                  <span className="mt-1 block text-base font-bold text-white">
                    {player.bowlingStyle}
                  </span>
                </div>
              </div>

              {/* Season Context Box */}
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-white/8 bg-black/40 p-4 text-xs leading-relaxed text-slate-400">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#F5D061]" />
                <p>
                  All player contract figures and squad classifications reflect verified IPL 2027
                  retention, trade, and Goa mini-auction records. IPL 2027 match-by-match stats will
                  populate once the 2027 season commences.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Teammates Section */}
        <section className="mt-16">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#F5D061]">
                {team.shortName} 2027 SQUAD
              </span>
              <h2 className="mt-1 font-display text-3xl font-black uppercase text-white">
                More {team.name} Teammates
              </h2>
            </div>
            <Link
              to={`/teams/${team.id}`}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#F5D061] hover:underline"
            >
              Full {team.shortName} Squad <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {teammates.map((tm) => (
              <PlayerCard key={tm.id} player={tm} showTeamBadge={false} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
