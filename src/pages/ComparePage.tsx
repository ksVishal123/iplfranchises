import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeftRight, Scale, Trophy } from 'lucide-react';
import { TEAMS, TEAM_MAP, getTeamSquadBreakdown } from '../data/database';
import type { TeamId } from '../types/ipl';
import { TeamLogo } from '../components/TeamLogo';

interface MetricRow {
  label: string;
  valA: number;
  valB: number;
  suffix?: string;
  prefix?: string;
  tag: '2027 Squad' | 'Historical (2008–2026)' | '2027 Auction';
}

export const ComparePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialA = (searchParams.get('a') as TeamId) || 'mi';
  const initialB = (searchParams.get('b') as TeamId) || 'csk';

  const [teamAId, setTeamAId] = useState<TeamId>(TEAM_MAP[initialA] ? initialA : 'mi');
  const [teamBId, setTeamBId] = useState<TeamId>(TEAM_MAP[initialB] ? initialB : 'csk');

  const teamA = TEAM_MAP[teamAId];
  const teamB = TEAM_MAP[teamBId];
  const squadA = getTeamSquadBreakdown(teamAId);
  const squadB = getTeamSquadBreakdown(teamBId);

  const metrics: MetricRow[] = [
    { label: 'Total 2027 Squad Members', valA: squadA.total, valB: squadB.total, tag: '2027 Squad' },
    { label: 'Indian Players', valA: squadA.indian, valB: squadB.indian, tag: '2027 Squad' },
    { label: 'Overseas Players', valA: squadA.overseas, valB: squadB.overseas, tag: '2027 Squad' },
    { label: 'Batters', valA: squadA.batters, valB: squadB.batters, tag: '2027 Squad' },
    { label: 'Bowlers', valA: squadA.bowlers, valB: squadB.bowlers, tag: '2027 Squad' },
    { label: 'All-Rounders', valA: squadA.allRounders, valB: squadB.allRounders, tag: '2027 Squad' },
    { label: 'Wicketkeepers', valA: squadA.wicketkeepers, valB: squadB.wicketkeepers, tag: '2027 Squad' },
    {
      label: '2027 Goa Auction Spend',
      valA: teamA.auction2027.auctionSpendCr,
      valB: teamB.auction2027.auctionSpendCr,
      prefix: '₹',
      suffix: ' Cr',
      tag: '2027 Auction',
    },
    {
      label: '2027 Remaining Purse',
      valA: teamA.auction2027.remainingPurseCr,
      valB: teamB.auction2027.remainingPurseCr,
      prefix: '₹',
      suffix: ' Cr',
      tag: '2027 Auction',
    },
    {
      label: 'Historical IPL Titles',
      valA: teamA.history.titles,
      valB: teamB.history.titles,
      tag: 'Historical (2008–2026)',
    },
    {
      label: 'All-Time Win Percentage',
      valA: teamA.history.winPercentage,
      valB: teamB.history.winPercentage,
      suffix: '%',
      tag: 'Historical (2008–2026)',
    },
    {
      label: 'All-Time Career Wins',
      valA: teamA.history.wins,
      valB: teamB.history.wins,
      tag: 'Historical (2008–2026)',
    },
  ];

  const handleSwap = () => {
    setTeamAId(teamBId);
    setTeamBId(teamAId);
  };

  return (
    <div className="min-h-screen bg-[#07080C] pb-20 pt-24 stadium-glow">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 text-center"
        >
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.24em] text-[#F5D061]">
            <Scale className="h-4 w-4" /> IPL 2027 HEAD-TO-HEAD ANALYZER
          </span>
          <h1 className="mt-2 font-display text-5xl font-black uppercase tracking-tight text-white sm:text-6xl">
            FRANCHISE <span className="text-gold-gradient">COMPARISON</span>
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-400">
            Select any two IPL 2027 franchises to compare verified squad depth, role distribution,
            Goa auction expenditure, and historical IPL championships.
          </p>
        </motion.div>

        {/* Team Selector Stage */}
        <div className="glass-panel mb-10 rounded-3xl p-6 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-11">
            {/* Franchise A */}
            <div className="flex flex-col items-center text-center md:col-span-5">
              <TeamLogo teamId={teamA.id} size={96} />
              <select
                value={teamAId}
                onChange={(e) => setTeamAId(e.target.value as TeamId)}
                className="mt-4 w-full max-w-xs rounded-xl border border-white/15 bg-[#0C101A] px-4 py-3 text-center text-sm font-bold text-white focus:border-[#D4AF37] focus:outline-none"
                aria-label="Select First Franchise"
              >
                {TEAMS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.shortName} — {t.name}
                  </option>
                ))}
              </select>
              <p className="mt-2 text-xs text-slate-400">
                Captain:{' '}
                <span className="font-semibold text-white">{teamA.management.captain}</span>
              </p>
              <Link
                to={`/teams/${teamA.id}`}
                className="mt-2 text-xs font-bold uppercase tracking-wider text-[#F5D061] hover:underline"
              >
                Open {teamA.shortName} Profile →
              </Link>
            </div>

            {/* Swap Center */}
            <div className="flex flex-col items-center justify-center md:col-span-1">
              <button
                type="button"
                onClick={handleSwap}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#F5D061] transition-all hover:scale-110 hover:bg-[#D4AF37] hover:text-black"
                aria-label="Swap franchises"
              >
                <ArrowLeftRight className="h-5 w-5" />
              </button>
              <span className="mt-2 font-display text-sm font-black uppercase tracking-[0.2em] text-slate-500">
                VS
              </span>
            </div>

            {/* Franchise B */}
            <div className="flex flex-col items-center text-center md:col-span-5">
              <TeamLogo teamId={teamB.id} size={96} />
              <select
                value={teamBId}
                onChange={(e) => setTeamBId(e.target.value as TeamId)}
                className="mt-4 w-full max-w-xs rounded-xl border border-white/15 bg-[#0C101A] px-4 py-3 text-center text-sm font-bold text-white focus:border-[#D4AF37] focus:outline-none"
                aria-label="Select Second Franchise"
              >
                {TEAMS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.shortName} — {t.name}
                  </option>
                ))}
              </select>
              <p className="mt-2 text-xs text-slate-400">
                Captain:{' '}
                <span className="font-semibold text-white">{teamB.management.captain}</span>
              </p>
              <Link
                to={`/teams/${teamB.id}`}
                className="mt-2 text-xs font-bold uppercase tracking-wider text-[#F5D061] hover:underline"
              >
                Open {teamB.shortName} Profile →
              </Link>
            </div>
          </div>
        </div>

        {/* Visual Dual-Bar Comparison Chart */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
            <span className="font-display text-2xl font-black uppercase text-white">
              {teamA.shortName}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#F5D061]">
              <Trophy className="h-4 w-4" /> Verified Comparison Metrics
            </span>
            <span className="font-display text-2xl font-black uppercase text-white">
              {teamB.shortName}
            </span>
          </div>

          <div className="space-y-6">
            {metrics.map((m) => {
              const maxVal = Math.max(m.valA, m.valB, 1);
              const pctA = (m.valA / maxVal) * 100;
              const pctB = (m.valB / maxVal) * 100;
              const aLeads = m.valA > m.valB;
              const bLeads = m.valB > m.valA;

              return (
                <div key={m.label} className="space-y-2">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span
                      className={`font-mono-num font-black ${
                        aLeads ? 'text-[#F5D061]' : 'text-white'
                      }`}
                    >
                      {m.prefix ?? ''}
                      {m.valA}
                      {m.suffix ?? ''}
                    </span>
                    <div className="text-center">
                      <span className="font-bold text-slate-200">{m.label}</span>
                      <span className="ml-2 hidden rounded bg-white/6 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400 sm:inline">
                        {m.tag}
                      </span>
                    </div>
                    <span
                      className={`font-mono-num font-black ${
                        bLeads ? 'text-[#F5D061]' : 'text-white'
                      }`}
                    >
                      {m.prefix ?? ''}
                      {m.valB}
                      {m.suffix ?? ''}
                    </span>
                  </div>

                  {/* Mirrored Dual Bars */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex justify-end overflow-hidden rounded-l-full bg-white/8 h-3">
                      <motion.div
                        key={`${teamA.id}-${m.label}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${pctA}%` }}
                        transition={{ duration: 0.55 }}
                        className="h-full rounded-l-full"
                        style={{
                          backgroundColor:
                            teamA.colors.primary === '#1B2133'
                              ? teamA.colors.secondary
                              : teamA.colors.primary,
                        }}
                      />
                    </div>
                    <div className="flex justify-start overflow-hidden rounded-r-full bg-white/8 h-3">
                      <motion.div
                        key={`${teamB.id}-${m.label}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${pctB}%` }}
                        transition={{ duration: 0.55 }}
                        className="h-full rounded-r-full"
                        style={{
                          backgroundColor:
                            teamB.colors.primary === '#1B2133'
                              ? teamB.colors.secondary
                              : teamB.colors.primary,
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
