// ===============================
// Revenue API Contracts
// ===============================

// -------- Responses / DTOs --------

export interface RevenueBreakdownDto {
  groupKey: string;
  revenue: number;
}

export interface RevenueTrendPointDto {
  periodStart: string; // ISO date string
  revenue: number;
}

export interface RevenueComparisonDto {
  periodAStart: string; // ISO date string
  periodAEnd: string;   // ISO date string
  periodARevenue: number;
  periodBStart: string; // ISO date string
  periodBEnd: string;   // ISO date string
  periodBRevenue: number;
  delta: number;
  percentChange: number;
}

export interface RevenueVarianceDto {
  periodStart: string; // ISO date string
  periodEnd: string;   // ISO date string
  actualRevenue: number;
  targetRevenue: number;
  delta: number;
  percentVariance: number;
}
