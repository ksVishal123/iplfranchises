import teamsRaw from './teams.json';
import tradesRaw from './trades.json';
import historyRaw from './history.json';

import cskSquad from './squads/csk.json';
import dcSquad from './squads/dc.json';
import gtSquad from './squads/gt.json';
import kkrSquad from './squads/kkr.json';
import lsgSquad from './squads/lsg.json';
import miSquad from './squads/mi.json';
import pbksSquad from './squads/pbks.json';
import rrSquad from './squads/rr.json';
import rcbSquad from './squads/rcb.json';
import srhSquad from './squads/srh.json';

import type {
  AuctionOverview,
  Player,
  PlayerRecord,
  SeasonResult,
  Team,
  TeamId,
  TradeRecord,
} from '../types/ipl';

export const TEAMS: Team[] = teamsRaw as Team[];

export const SQUADS_BY_TEAM: Record<TeamId, Player[]> = {
  csk: cskSquad as Player[],
  dc: dcSquad as Player[],
  gt: gtSquad as Player[],
  kkr: kkrSquad as Player[],
  lsg: lsgSquad as Player[],
  mi: miSquad as Player[],
  pbks: pbksSquad as Player[],
  rr: rrSquad as Player[],
  rcb: rcbSquad as Player[],
  srh: srhSquad as Player[],
};

export const ALL_PLAYERS: Player[] = [
  ...SQUADS_BY_TEAM.csk,
  ...SQUADS_BY_TEAM.dc,
  ...SQUADS_BY_TEAM.gt,
  ...SQUADS_BY_TEAM.kkr,
  ...SQUADS_BY_TEAM.lsg,
  ...SQUADS_BY_TEAM.mi,
  ...SQUADS_BY_TEAM.pbks,
  ...SQUADS_BY_TEAM.rr,
  ...SQUADS_BY_TEAM.rcb,
  ...SQUADS_BY_TEAM.srh,
];

export const TRADES_2027: TradeRecord[] = tradesRaw as TradeRecord[];
export const AUCTION_OVERVIEW: AuctionOverview = historyRaw.auctionOverview as AuctionOverview;
export const HISTORICAL_SEASONS: SeasonResult[] = historyRaw.seasons as SeasonResult[];
export const ALL_TIME_RECORDS: PlayerRecord[] = historyRaw.allTimeRecords as PlayerRecord[];

export const TEAM_MAP: Record<TeamId, Team> = TEAMS.reduce((acc, team) => {
  acc[team.id] = team;
  return acc;
}, {} as Record<TeamId, Team>);

export function getTeamById(id: string | undefined): Team | undefined {
  if (!id) return undefined;
  return TEAM_MAP[id.toLowerCase() as TeamId];
}

export function getPlayerById(id: string | undefined): Player | undefined {
  if (!id) return undefined;
  return ALL_PLAYERS.find((p) => p.id === id);
}

export function getPlayersByTeam(teamId: TeamId): Player[] {
  return SQUADS_BY_TEAM[teamId] ?? [];
}

export interface SquadBreakdown {
  total: number;
  indian: number;
  overseas: number;
  batters: number;
  bowlers: number;
  allRounders: number;
  wicketkeepers: number;
  retained: number;
  traded: number;
  auctionBought: number;
  totalRosterValueCr: number;
}

export function getTeamSquadBreakdown(teamId: TeamId): SquadBreakdown {
  const squad = getPlayersByTeam(teamId);
  return {
    total: squad.length,
    indian: squad.filter((p) => !p.isOverseas).length,
    overseas: squad.filter((p) => p.isOverseas).length,
    batters: squad.filter((p) => p.role === 'Batter').length,
    bowlers: squad.filter((p) => p.role === 'Bowler').length,
    allRounders: squad.filter((p) => p.role === 'All-rounder').length,
    wicketkeepers: squad.filter((p) => p.role === 'Wicketkeeper').length,
    retained: squad.filter((p) => p.acquisitionType === 'Retained').length,
    traded: squad.filter((p) => p.acquisitionType === 'Traded').length,
    auctionBought: squad.filter((p) => p.acquisitionType === 'Auction Bought').length,
    totalRosterValueCr: Number(
      squad.reduce((sum, p) => sum + (p.priceCr ?? 0), 0).toFixed(2)
    ),
  };
}

export function getCountryFlag(country: string): string {
  const flags: Record<string, string> = {
    India: '🇮🇳',
    Australia: '🇦🇺',
    England: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    'South Africa': '🇿🇦',
    'West Indies': '🌴',
    'New Zealand': '🇳🇿',
    'Sri Lanka': '🇱🇰',
    Afghanistan: '🇦🇫',
    Bangladesh: '🇧🇩',
  };
  return flags[country] ?? '🌍';
}
