import type { RevenueTrendPointDto } from "../../services/RevenueService/Types";

export function isValidRevenueTotal(data: unknown): data is number {
  return typeof data === "number" && Number.isFinite(data);
}

export function isValidRevenueTrend(
  data: unknown,
): data is RevenueTrendPointDto[] {
  if (!Array.isArray(data)) return false;

  return data.every(
    (point) =>
      point &&
      typeof point === "object" &&
      typeof point.periodStart === "string" &&
      typeof point.revenue === "number",
  );
}