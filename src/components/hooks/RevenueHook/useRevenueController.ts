import { useEffect, useState } from "react";
import type { RevenueService } from "../../services/RevenueService/RevenueService";
import {
  defaultRevenueTotalRequest,
  defaultRevenueTrendRequest,
} from "./defaultDataTypes";
import { isValidRevenueTotal, isValidRevenueTrend } from "./guards";
import type {
  RevenueTotalRequest,
  RevenueTrendRequest,
  useRevenueControllerResult,
} from "./RevenueTypes";
import { ApiClientError } from "../../services/ApiClient";
import type { RevenueTrendPointDto } from "../../services/RevenueService/Types";

export function useRevenueController(
  revenueService: RevenueService,
): useRevenueControllerResult {
  const [totalRevenue, setTotalRevenue] = useState<number | null>(0);
  const [revenueTrend, setRevenueTrend] = useState<RevenueTrendPointDto[]>([]); // NEW
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function fetchRevenueTotal(request?: RevenueTotalRequest) {
    setIsLoading(true);
    setError(null);

    try {
      const data = await revenueService.getTotalRevenue(
        request ?? defaultRevenueTotalRequest,
      );

      if (!isValidRevenueTotal(data)) {
        setTotalRevenue(0);
        setError("No valid total revenue returned");
        return;
      }

      setTotalRevenue(data);
    } catch (e) {
      setTotalRevenue(null);
      if (e instanceof ApiClientError) {
        switch (e.problem.code) {
          case "NOT_FOUND":
            setError("Location not found");
            break;
          case "RATE_LIMITED":
            setError("Too many requests. Please try again shortly.");
            break;
          case "UNAUTHENTICATED":
            setError("Invalid API key");
            break;
          case "NETWORK_ERROR":
            setError("Network error. Check your connection.");
            break;
          case "TIMEOUT":
            setError("Request timed out. Please try again.");
            break;
          default:
            setError("Failed to fetch revenue data");
        }
      } else {
        setError("Something went wrong");
      }
    } finally {
      setIsLoading(false);
    }
  }

  async function fetchRevenueTrend(request?: RevenueTrendRequest) {
    setIsLoading(true);
    setError(null);

    try {
      const data = await revenueService.getRevenueTrend(
        request ?? defaultRevenueTrendRequest,
      );

      if (!isValidRevenueTrend(data)) {
        setRevenueTrend([]);
        setError("No valid revenue trend returned");
        return;
      }

      setRevenueTrend(data);
    } catch (e) {
      setRevenueTrend([]);
      if (e instanceof ApiClientError) {
        switch (e.problem.code) {
          case "NOT_FOUND":
            setError("Revenue trend data not found");
            break;
          case "RATE_LIMITED":
            setError("Too many requests. Please try again shortly.");
            break;
          case "UNAUTHENTICATED":
            setError("Invalid API key");
            break;
          case "NETWORK_ERROR":
            setError("Network error. Check your connection.");
            break;
          case "TIMEOUT":
            setError("Request timed out. Please try again.");
            break;
          default:
            setError("Failed to fetch revenue trend");
        }
      } else {
        setError("Something went wrong");
      }
    } finally {
      setIsLoading(false);
    }
  }

  async function getTotalRevenue(request?: RevenueTotalRequest) {
    await fetchRevenueTotal(request);
  }

  async function getRevenueTrend(request?: RevenueTrendRequest) {
    await fetchRevenueTrend(request);
  }

  useEffect(() => {
    // initial load: total + trend in parallel if you want
    fetchRevenueTotal();
    // fetchRevenueTrend();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    totalRevenue,
    revenueTrend,
    isLoading,
    error,
    getTotalRevenue,
    getRevenueTrend,
  };
}
