import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Plane } from 'lucide-react';
import type { Player } from '../types/ipl';
import { TEAM_MAP } from '../data/database';
import { useAdmin } from '../context/AdminContext';
import { PlayerAvatar } from './PlayerAvatar';

interface PlayerCardProps {
  player: Player;
  showTeamBadge?: boolean;
}

const ACQ_STYLES: Record<Player['acquisitionType'], string> = {
  Retained: 'border-emerald-400/30 bg-emerald-500/12 text-emerald-300',
  'Auction Bought': 'border-[#F5D061]/40 bg-[#D4AF37]/15 text-[#FCE588]',
  Traded: 'border-sky-400/35 bg-sky-500/15 text-sky-300',
};

export const PlayerCard: React.FC<PlayerCardProps> = ({ player, showTeamBadge = true }) => {
  const { state } = useAdmin();
  const team = TEAM_MAP[player.teamId];

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0D111B] shadow-[0_14px_34px_rgba(0,0,0,0.45)] transition-colors hover:border-[#D4AF37]/45"
    >
      <Link to={`/players/${player.id}`} className="flex h-full flex-col">
        <PlayerAvatar player={player} team={team} size="md" />

        <div className="flex flex-1 flex-col justify-between p-4">
          <div>
            {/* Badges Row */}
            <div className="mb-2 flex flex-wrap items-center gap-1.5">
              <span
                className={`rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${ACQ_STYLES[player.acquisitionType]}`}
              >
                {player.acquisitionType}
                {player.tradedFrom ? ` · ${player.tradedFrom}` : ''}
              </span>

              {player.isOverseas && (
                <span className="inline-flex items-center gap-1 rounded-md border border-purple-400/30 bg-purple-500/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-purple-200">
                  <Plane className="h-2.5 w-2.5" /> OS
                </span>
              )}

              {showTeamBadge && (
                <span
                  className="ml-auto rounded-md px-2 py-0.5 font-display text-xs font-extrabold tracking-wider"
                  style={{
                    backgroundColor: `${team.colors.primary}22`,
                    color: team.colors.primary === '#1B2133' ? team.colors.secondary : team.colors.primary,
                    border: `1px solid ${team.colors.primary}44`,
                  }}
                >
                  {team.shortName}
                </span>
              )}
            </div>

            {/* Name */}
            <h3 className="font-display text-2xl font-extrabold uppercase leading-tight tracking-wide text-white transition-colors group-hover:text-[#F5D061]">
              {player.name}
            </h3>

            {/* Role */}
            <p className="mt-0.5 text-xs font-medium text-slate-400">
              {player.role} · <span className="text-slate-300">{player.roleDetail}</span>
            </p>
          </div>

          {/* Price & CTA Footer */}
          <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3">
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                2027 Contract
              </span>
              <span className="font-mono-num text-sm font-bold text-[#F5D061]">
                {state.showPrices ? player.priceDisplay : 'Hidden'}
              </span>
            </div>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all group-hover:border-[#D4AF37]/50 group-hover:bg-[#D4AF37] group-hover:text-black">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
