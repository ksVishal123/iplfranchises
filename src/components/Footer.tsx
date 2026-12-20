import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Trophy } from 'lucide-react';
import { AUCTION_OVERVIEW, TEAMS } from '../data/database';

export const Footer: React.FC = () => {
  return (
    <footer className="relative border-t border-white/10 bg-[#05060A]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/45 bg-[#D4AF37]/15">
                <Trophy className="h-5 w-5 text-[#F5D061]" />
              </div>
              <div>
                <span className="font-display text-2xl font-black tracking-wider text-white">
                  IPL <span className="text-gold-gradient">2027</span>
                </span>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                  Complete Franchise Explorer
                </p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Dedicated exclusively to the 20th edition of the Indian Premier League — IPL 2027.
              Complete 10-franchise squads, Goa mini-auction records, and verified league history.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-4 font-display text-sm font-bold uppercase tracking-[0.2em] text-[#F5D061]">
              Explore IPL 2027
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link to="/teams" className="hover:text-[#F5D061] transition-colors">All 10 Franchises</Link></li>
              <li><Link to="/players" className="hover:text-[#F5D061] transition-colors">Complete 2027 Player Database</Link></li>
              <li><Link to="/auction" className="hover:text-[#F5D061] transition-colors">IPL 2027 Auction Center</Link></li>
              <li><Link to="/compare" className="hover:text-[#F5D061] transition-colors">Franchise Comparison Tool</Link></li>
              <li><Link to="/statistics" className="hover:text-[#F5D061] transition-colors">League Statistics & Records</Link></li>
              <li><Link to="/history" className="hover:text-[#F5D061] transition-colors">Championship History (2008–2026)</Link></li>
            </ul>
          </div>

          {/* Franchises */}
          <div>
            <h4 className="mb-4 font-display text-sm font-bold uppercase tracking-[0.2em] text-[#F5D061]">
              2027 Franchises
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-300">
              {TEAMS.map((t) => (
                <Link
                  key={t.id}
                  to={`/teams/${t.id}`}
                  className="truncate hover:text-[#F5D061] transition-colors"
                >
                  {t.shortName} · {t.city.split(',')[0]}
                </Link>
              ))}
            </div>
          </div>

          {/* Official References */}
          <div>
            <h4 className="mb-4 font-display text-sm font-bold uppercase tracking-[0.2em] text-[#F5D061]">
              Official Data Sources
            </h4>
            <div className="space-y-3 text-xs text-slate-400">
              <a
                href={AUCTION_OVERVIEW.officialReferenceUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-slate-200 transition-colors hover:border-[#D4AF37]/45 hover:text-[#F5D061]"
              >
                <span>IPL 2027 Official Auction Portal</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={AUCTION_OVERVIEW.retentionsArticleUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-slate-200 transition-colors hover:border-[#D4AF37]/45 hover:text-[#F5D061]"
              >
                <span>TATA IPL 2027 Retentions List</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <p className="leading-relaxed text-slate-500">
                Unconfirmed appointments and undisclosed contract values are explicitly marked as
                &ldquo;Not confirmed&rdquo;. Historical records are clearly separated from 2027 data.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>IPL 2027 Complete Team &amp; Player Explorer · 20th Edition Season Database</p>
          <p>Auction Reference: {AUCTION_OVERVIEW.auctionDate} · {AUCTION_OVERVIEW.venue}</p>
        </div>
      </div>
    </footer>
  );
};
