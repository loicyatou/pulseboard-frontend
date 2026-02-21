import type {
  RevenueBreakdownRequest,
  RevenueComparePeriodsRequest,
  RevenueCompareToTargetRequest,
  RevenueTotalRequest,
  RevenueTrendRequest,
} from "../../hooks/RevenueHook/RevenueTypes";
import { ApiClient } from "../ApiClient";
import type {
  RevenueBreakdownDto,
  RevenueTrendPointDto,
  RevenueComparisonDto,
  RevenueVarianceDto,
} from "./Types";

export class RevenueService {
  private readonly client: ApiClient;

  constructor(_client?: ApiClient) {
    this.client =
      _client ??
      new ApiClient({
        baseURL: import.meta.env.VITE_OPEN_WEATHER_BASE_URL + "api/Revenue",
        onProblem: (p) => {
          console.warn("Revenue Controller Problem: ", {
            code: p.code,
            status: p.status,
            requestId: p.requestId,
            message: p.message,
          });
        },
      });
  }

  async getTotalRevenue(revTotalReq: RevenueTotalRequest): Promise<number> {
    const result = await this.client.post<number>(
      revTotalReq,
      "/total",
    );

    if (!result || typeof result !== "number") {
      return 0;
    }

    return result;
  }

  async getRevenueBreakdown(
    req: RevenueBreakdownRequest,
  ): Promise<RevenueBreakdownDto[]> {
    const result = await this.client.post<RevenueBreakdownDto[]>(
      req,
     "/breakdown",
    );

    return result ?? [];
  }

  async getRevenueTrend(
    req: RevenueTrendRequest,
  ): Promise<RevenueTrendPointDto[]> {
    const result = await this.client.post<RevenueTrendPointDto[]>(
      req,
      "/trend",
    );

    return result ?? [];
  }

  async compareRevenuePeriods(
    req: RevenueComparePeriodsRequest,
  ): Promise<RevenueComparisonDto | null> {
    const result = await this.client.post<RevenueComparisonDto>(
      req,
      "/compare-periods",
    );

    return result ?? null;
  }

  async compareRevenueToTarget(
    req: RevenueCompareToTargetRequest,
  ): Promise<RevenueVarianceDto | null> {
    const result = await this.client.post<RevenueVarianceDto>(
      req,
      "/compare-to-target",
    );

    return result ?? null;
  }
}
