import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, Scale, Sparkles, Trophy } from 'lucide-react';
import {
  ALL_TIME_RECORDS,
  TEAMS,
  getTeamSquadBreakdown,
} from '../data/database';
import { TeamLogo } from '../components/TeamLogo';

export const StatisticsPage: React.FC = () => {
  const sortedByWinPct = [...TEAMS].sort(
    (a, b) => b.history.winPercentage - a.history.winPercentage
  );

  return (
    <div className="min-h-screen bg-[#07080C] pb-20 pt-24 stadium-glow">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.24em] text-[#F5D061]">
              <BarChart3 className="h-4 w-4" /> VERIFIED LEAGUE ANALYTICS
            </span>
            <h1 className="mt-2 font-display text-5xl font-black uppercase tracking-tight text-white sm:text-6xl lg:text-7xl">
              IPL <span className="text-gold-gradient">STATISTICS &amp; RECORDS</span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
              IPL 2027 squad &amp; auction analytics are clearly separated from historical IPL
              2008–2026 tournament records.
            </p>
          </div>
          <Link
            to="/compare"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#F5D061] to-[#D4AF37] px-6 py-3.5 text-xs font-black uppercase tracking-[0.18em] text-black shadow-lg hover:brightness-110"
          >
            <Scale className="h-4 w-4" /> Compare Any 2 Franchises
          </Link>
        </motion.div>

        {/* PART 1: IPL 2027 SQUAD & AUCTION MATRIX */}
        <section className="mb-16">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="rounded-md border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#FCE588]">
                IPL 2027 SEASON DATA
              </span>
              <h2 className="mt-2 font-display text-4xl font-black uppercase text-white">
                2027 Squad Balance Across All 10 Franchises
              </h2>
            </div>
            <Link
              to="/auction"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F5D061] hover:underline"
            >
              Open Auction Center <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="glass-panel overflow-hidden rounded-3xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03] text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-400">
                    <th className="px-5 py-4">Franchise</th>
                    <th className="px-4 py-4 text-center">Squad</th>
                    <th className="px-4 py-4 text-center">Indian</th>
                    <th className="px-4 py-4 text-center">Overseas</th>
                    <th className="px-4 py-4 text-center">Bat</th>
                    <th className="px-4 py-4 text-center">Bowl</th>
                    <th className="px-4 py-4 text-center">AR</th>
                    <th className="px-4 py-4 text-center">WK</th>
                    <th className="px-5 py-4 text-right">Goa Spend</th>
                    <th className="px-5 py-4 text-right">Purse Left</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/6">
                  {TEAMS.map((t) => {
                    const b = getTeamSquadBreakdown(t.id);
                    return (
                      <tr key={t.id} className="transition-colors hover:bg-white/[0.035]">
                        <td className="px-5 py-3.5">
                          <Link
                            to={`/teams/${t.id}`}
                            className="inline-flex items-center gap-2.5 font-bold text-white hover:text-[#F5D061]"
                          >
                            <TeamLogo teamId={t.id} size={28} />
                            <span>{t.name}</span>
                          </Link>
                        </td>
                        <td className="px-4 py-3.5 text-center font-mono-num font-bold text-white">
                          {b.total}
                        </td>
                        <td className="px-4 py-3.5 text-center font-mono-num text-slate-300">
                          {b.indian}
                        </td>
                        <td className="px-4 py-3.5 text-center font-mono-num text-purple-300">
                          {b.overseas}
                        </td>
                        <td className="px-4 py-3.5 text-center font-mono-num text-slate-300">
                          {b.batters}
                        </td>
                        <td className="px-4 py-3.5 text-center font-mono-num text-sky-300">
                          {b.bowlers}
                        </td>
                        <td className="px-4 py-3.5 text-center font-mono-num text-emerald-300">
                          {b.allRounders}
                        </td>
                        <td className="px-4 py-3.5 text-center font-mono-num text-amber-300">
                          {b.wicketkeepers}
                        </td>
                        <td className="px-5 py-3.5 text-right font-mono-num font-bold text-[#F5D061]">
                          ₹{t.auction2027.auctionSpendCr.toFixed(2)} Cr
                        </td>
                        <td className="px-5 py-3.5 text-right font-mono-num text-emerald-300">
                          ₹{t.auction2027.remainingPurseCr.toFixed(2)} Cr
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* PART 2: ALL-TIME RECORDS (HISTORICAL + 2027 AUCTION RECORDS CLEARLY TAGGED) */}
        <section className="mb-16">
          <div className="mb-6">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/35 bg-sky-500/12 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-sky-300">
              <Sparkles className="h-3.5 w-3.5" /> VERIFIED BENCHMARKS
            </span>
            <h2 className="mt-2 font-display text-4xl font-black uppercase text-white">
              All-Time IPL Player &amp; Franchise Records
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ALL_TIME_RECORDS.map((rec) => (
              <div
                key={rec.id}
                className="glass-panel flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <span
                    className={`inline-block rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                      rec.era.includes('2027')
                        ? 'border border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#FCE588]'
                        : 'border border-white/12 bg-white/[0.05] text-slate-300'
                    }`}
                  >
                    {rec.era}
                  </span>
                  <p className="mt-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                    {rec.category}
                  </p>
                  <p className="mt-1 font-mono-num text-3xl font-black text-[#F5D061]">
                    {rec.value}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-black uppercase text-white">
                    {rec.holder}
                  </h3>
                  <p className="text-xs font-semibold text-slate-300">{rec.teamContext}</p>
                </div>
                <p className="mt-3 border-t border-white/8 pt-3 text-xs leading-relaxed text-slate-400">
                  {rec.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* PART 3: HISTORICAL FRANCHISE WIN-LOSS LEADERBOARD (2008–2026) */}
        <section>
          <div className="mb-5">
            <span className="rounded-md border border-white/15 bg-white/[0.05] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-300">
              HISTORICAL DATA · IPL 2008–2026
            </span>
            <h2 className="mt-2 font-display text-4xl font-black uppercase text-white">
              All-Time Franchise Performance Table
            </h2>
          </div>

          <div className="glass-panel overflow-hidden rounded-3xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03] text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-400">
                    <th className="px-5 py-4">Rank</th>
                    <th className="px-5 py-4">Franchise</th>
                    <th className="px-4 py-4 text-center">Matches</th>
                    <th className="px-4 py-4 text-center">Wins</th>
                    <th className="px-4 py-4 text-center">Losses</th>
                    <th className="px-4 py-4 text-center">Win %</th>
                    <th className="px-5 py-4 text-right">IPL Titles</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/6">
                  {sortedByWinPct.map((t, idx) => (
                    <tr key={t.id} className="hover:bg-white/[0.035]">
                      <td className="px-5 py-3.5 font-mono-num text-xs font-bold text-slate-400">
                        #{idx + 1}
                      </td>
                      <td className="px-5 py-3.5">
                        <Link
                          to={`/teams/${t.id}`}
                          className="inline-flex items-center gap-2.5 font-bold text-white hover:text-[#F5D061]"
                        >
                          <TeamLogo teamId={t.id} size={28} />
                          <span>{t.name}</span>
                        </Link>
                      </td>
                      <td className="px-4 py-3.5 text-center font-mono-num text-slate-300">
                        {t.history.matchesPlayed}
                      </td>
                      <td className="px-4 py-3.5 text-center font-mono-num font-bold text-emerald-300">
                        {t.history.wins}
                      </td>
                      <td className="px-4 py-3.5 text-center font-mono-num text-rose-300">
                        {t.history.losses}
                      </td>
                      <td className="px-4 py-3.5 text-center font-mono-num font-bold text-[#F5D061]">
                        {t.history.winPercentage}%
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        {t.history.titles > 0 ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-2.5 py-0.5 font-mono-num text-xs font-bold text-[#FCE588]">
                            <Trophy className="h-3 w-3" /> {t.history.titles}
                          </span>
                        ) : (
                          <span className="text-xs text-slate-500">0</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
