export type TeamId =
  | 'csk'
  | 'dc'
  | 'gt'
  | 'kkr'
  | 'lsg'
  | 'mi'
  | 'pbks'
  | 'rr'
  | 'rcb'
  | 'srh';

export type PlayerRole = 'Batter' | 'Bowler' | 'All-rounder' | 'Wicketkeeper';

export type AcquisitionType = 'Retained' | 'Auction Bought' | 'Traded';

export interface SupportStaffMember {
  role: string;
  name: string;
}

export interface TeamManagement {
  captain: string;
  captainConfirmed: boolean;
  viceCaptain: string;
  headCoach: string;
  mentor: string;
  supportStaff: SupportStaffMember[];
}

export interface TeamAuction2027 {
  preAuctionPurseCr: number;
  auctionSpendCr: number;
  remainingPurseCr: number;
  playersBoughtCount: number;
  retainedCount: number;
  tradedInCount: number;
  topBuy: string;
  topBuyPriceCr: number | null;
  topBuyPriceDisplay: string;
}

export interface TeamHistory {
  titles: number;
  titleYears: number[];
  runnerUpYears: number[];
  matchesPlayed: number;
  wins: number;
  losses: number;
  winPercentage: number;
  summary: string;
  milestones: string[];
}

export interface Team {
  id: TeamId;
  name: string;
  shortName: string;
  tagline: string;
  city: string;
  homeStadium: string;
  stadiumCapacity: string;
  foundedYear: number;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    gradientFrom: string;
    gradientTo: string;
    glow: string;
  };
  management: TeamManagement;
  auction2027: TeamAuction2027;
  history: TeamHistory;
  released2027: string[];
  notes2027?: string;
}

export interface Player {
  id: string;
  name: string;
  teamId: TeamId;
  country: string;
  isOverseas: boolean;
  role: PlayerRole;
  roleDetail: string;
  battingStyle: string;
  bowlingStyle: string;
  acquisitionType: AcquisitionType;
  tradedFrom?: string;
  priceCr: number | null;
  priceDisplay: string;
  isCaptain?: boolean;
  isRecordBuy?: string;
  photoUrl: string | null;
}

export interface TradeRecord {
  id: string;
  playerName: string;
  fromTeam: string;
  fromTeamId: TeamId;
  toTeam: string;
  toTeamId: TeamId;
  feeDisplay: string;
  feeCr: number | null;
  type: 'Swap' | 'Cash / Direct Trade';
  note?: string;
}

export interface SeasonResult {
  year: number;
  winner: string;
  winnerId: TeamId | 'dc-old';
  runnerUp: string;
  margin: string;
  venue: string;
}

export interface PlayerRecord {
  id: string;
  category: string;
  holder: string;
  teamContext: string;
  value: string;
  detail: string;
  era: string;
}

export interface AuctionOverview {
  season: number;
  edition: string;
  auctionDate: string;
  venue: string;
  retentionDeadline: string;
  totalPlayersSold: number;
  overseasPlayersSold: number;
  uncappedPlayersSold: number;
  totalAuctionSpendCr: number;
  totalRetained: number;
  overseasRetained: number;
  totalRetentionSpendCr: number;
  totalReleased: number;
  officialReferenceUrl: string;
  retentionsArticleUrl: string;
  dataStatusNote: string;
}
