import type { RevenueTrendPointDto } from "../../services/RevenueService/Types";

export type useRevenueControllerResult = {
  totalRevenue?: number | null;
  revenueTrend: RevenueTrendPointDto[];
  isLoading: boolean;
  error: string | null;
  getTotalRevenue: (request: RevenueTotalRequest) => Promise<void>;
  getRevenueTrend: (request?: RevenueTrendRequest) => Promise<void>;
};

export type Region = "UK" | "EU";

export type Segment = "SMB" | "Mid" | "Enterprise";

export type RevenueGroupBy = "Region" | "Segment" | "ProductLine" | "Customer";

export type BucketType = "Daily" | "Weekly" | "Monthly" | "Yearly";

// -------- Filters --------

export interface RevenueFilters {
  region?: Region;
  segment?: Segment;
  productLine?: string;
  customerId?: number;
}

// -------- Requests --------

export interface RevenueTotalRequest {
  start: string;
  end: string;
  filters?: RevenueFilters;
}

export interface RevenueBreakdownRequest {
  start: string;
  end: string;
  groupBy: RevenueGroupBy;
  filters?: RevenueFilters;
}

export interface RevenueTrendRequest {
  start: string;
  end: string;
  bucket: BucketType;
  filters?: RevenueFilters;
}

export interface RevenueComparePeriodsRequest {
  periodAStart: string;
  periodAEnd: string;
  periodBStart: string;
  periodBEnd: string;
  filters?: RevenueFilters;
}

export interface RevenueCompareToTargetRequest {
  periodStart: string;
  periodEnd: string;
  filters?: RevenueFilters;
}
