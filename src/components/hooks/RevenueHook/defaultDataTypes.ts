import type { RevenueTotalRequest, RevenueTrendRequest } from "./RevenueTypes";

const beginningOfTime = "1970-01-01T00:00:00.000Z";
const nowIso = new Date().toISOString();

export const defaultRevenueTotalRequest: RevenueTotalRequest = {
  start: beginningOfTime,
  end: nowIso,
  filters: {
    region: undefined,
    segment: undefined,
    productLine: undefined,
    customerId: undefined,
  },
};

export const defaultRevenueTrendRequest: RevenueTrendRequest = {
  start: beginningOfTime,
  end: nowIso,
  bucket: "Monthly",
  filters: {
    region: undefined,
    segment: undefined,
    productLine: undefined,
    customerId: undefined,
  },
};