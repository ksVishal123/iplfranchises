import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Database,
  ExternalLink,
  FileJson,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import { ALL_PLAYERS, AUCTION_OVERVIEW, TEAMS } from '../data/database';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#07080C] pb-20 pt-24 stadium-glow">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-b border-white/10 pb-8"
        >
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.24em] text-[#F5D061]">
            <ShieldCheck className="h-4 w-4" /> DATA INTEGRITY &amp; ARCHITECTURE
          </span>
          <h1 className="mt-2 font-display text-5xl font-black uppercase tracking-tight text-white sm:text-6xl">
            ABOUT <span className="text-gold-gradient">IPL 2027 EXPLORER</span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Built exclusively for the 20th edition of the Indian Premier League — TATA IPL 2027.
            Every roster entry, pre-auction trade, retention figure, and Goa mini-auction purchase
            is verified against official IPL 2027 releases with zero outdated 2025/2026 squads and
            zero fabricated placeholder data.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Official References */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8">
            <h2 className="flex items-center gap-2 font-display text-3xl font-black uppercase text-white">
              <Trophy className="h-6 w-6 text-[#F5D061]" /> Primary Official References
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              {AUCTION_OVERVIEW.dataStatusNote}
            </p>
            <div className="mt-5 space-y-3">
              <a
                href={AUCTION_OVERVIEW.officialReferenceUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-semibold text-white hover:border-[#D4AF37]/50 hover:text-[#F5D061]"
              >
                <span>iplt20.com/auction/2027/teams</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href={AUCTION_OVERVIEW.retentionsArticleUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-semibold text-white hover:border-[#D4AF37]/50 hover:text-[#F5D061]"
              >
                <span>TATA IPL 2027 Retentions Announcement</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href="https://www.iplt20.com/teams"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-semibold text-white hover:border-[#D4AF37]/50 hover:text-[#F5D061]"
              >
                <span>Official IPL Teams Directory</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Data Standards */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8">
            <h2 className="flex items-center gap-2 font-display text-3xl font-black uppercase text-white">
              <Database className="h-6 w-6 text-[#F5D061]" /> Verification Standards
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {[
                `All ${TEAMS.length} IPL 2027 franchises and all ${ALL_PLAYERS.length} verified active squad players included.`,
                'Unconfirmed captaincies (KKR & LSG) and vice-captaincies are transparently marked as "Not confirmed".',
                'No fabricated player portraits or stock faces — player cards render team-branded broadcast kits until official BCCI photo URLs are attached.',
                'Historical records (2008–2026) are cleanly separated from 2027 season rosters and auction analytics.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5D061]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modular JSON Architecture Card */}
        <div className="glass-panel mt-6 rounded-3xl p-6 sm:p-8">
          <h2 className="flex items-center gap-2 font-display text-3xl font-black uppercase text-white">
            <FileJson className="h-6 w-6 text-[#F5D061]" /> Maintainable Structured JSON Database
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            All data is modularized into clean TypeScript-validated JSON files so roster replacements,
            mid-season injury replacements, or newly confirmed leadership appointments can be updated
            in seconds:
          </p>
          <div className="mt-5 grid grid-cols-1 gap-3 font-mono-num text-xs sm:grid-cols-2 lg:grid-cols-3">
            {[
              { path: 'src/data/teams.json', desc: '10 franchise profiles, management, purses & history' },
              { path: 'src/data/squads/*.json', desc: '10 separate team JSON files (249 players)' },
              { path: 'src/data/trades.json', desc: '15 confirmed pre-auction 2027 trades' },
              { path: 'src/data/history.json', desc: '19 completed seasons & all-time records' },
              { path: 'src/data/database.ts', desc: 'Aggregated query & dynamic stat selectors' },
              { path: 'src/types/ipl.ts', desc: 'Strict TypeScript domain interfaces' },
            ].map((file) => (
              <div
                key={file.path}
                className="rounded-xl border border-white/8 bg-black/40 p-3.5"
              >
                <span className="font-bold text-[#F5D061]">{file.path}</span>
                <p className="mt-1 font-sans text-slate-400">{file.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/teams"
              className="rounded-xl bg-[#D4AF37] px-5 py-2.5 text-xs font-black uppercase tracking-widest text-black"
            >
              Explore All 10 Teams
            </Link>
            <Link
              to="/players"
              className="rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white hover:border-[#D4AF37]/50"
            >
              Browse All {ALL_PLAYERS.length} Players
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
