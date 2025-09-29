export const TOGGLE_ACTIVE_CLASS_NAME = "toggle-active";

// ------ Trading Rewards Chart ------ //
export type TradingRewardsDatum = {
  date: number;
  cumulativeAmount: number;
};

export type AffiliatesProgramDatum = {
  date: number;
  cumulativeAmount: number;
};

export enum AffiliatesProgramPeriod {
  Period1d = "Period1d",
  Period7d = "Period7d",
  Period30d = "Period30d",
  Period90d = "Period90d",
  PeriodAllTime = "PeriodAllTime",
}

export enum AffiliatesProgramMetric {
  ReferredVolume = "referredVolume",
  AffiliateEarnings = "totalEarnings",
  ReferredUsers = "totalReferredUsers",
  ReferredTrades = "totalReferredTrades",
}

export const affiliatesProgramPeriods = Object.keys(
  AffiliatesProgramPeriod
) as AffiliatesProgramPeriod[];

export enum TradingRewardsPeriod {
  Period1d = "Period1d",
  Period7d = "Period7d",
  Period30d = "Period30d",
  Period90d = "Period90d",
  PeriodAllTime = "PeriodAllTime",
}

export const tradingRewardsPeriods = Object.keys(
  TradingRewardsPeriod
) as TradingRewardsPeriod[];
