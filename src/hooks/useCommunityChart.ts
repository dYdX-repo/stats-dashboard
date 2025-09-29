// };
import { useEffect, useState } from "react";

import { IDateStats } from "@/constants/affiliates";
import {
  AffiliatesProgramMetric,
  AffiliatesProgramPeriod,
} from "@/constants/charts";

const affiliatesBaseUrl = import.meta.env.VITE_FUUL_API_BASE_URL;

export const useCommunityChart = (
  selectedChartMetric: AffiliatesProgramMetric,
  customStartDate?: Date,
  customEndDate?: Date
) => {
  // State to keep track of selected period
  const [selectedPeriod, setSelectedPeriod] = useState<AffiliatesProgramPeriod>(
    AffiliatesProgramPeriod.Period7d
  );

  // State to track if we're using custom date range
  const [isCustomDateRange, setIsCustomDateRange] = useState<boolean>(false);

  // State to store the metric data for the currently selected period
  const [metricData, setMetricData] = useState<
    { date: number; cumulativeAmount: number }[]
  >([]);

  useEffect(() => {
    // If custom dates are provided, use them and set isCustomDateRange to true
    if (customStartDate && customEndDate) {
      setIsCustomDateRange(true);
    } else {
      setIsCustomDateRange(false);
    }

    fetchMetricData();
  }, [selectedChartMetric, selectedPeriod, customStartDate, customEndDate]);

  const getStartDate = (): string => {
    // If using custom date range, return the custom start date
    if (isCustomDateRange && customStartDate) {
      return customStartDate.toISOString();
    }

    const now = new Date();

    switch (selectedPeriod) {
      case AffiliatesProgramPeriod.Period1d: {
        const date = new Date(now);
        date.setDate(date.getDate() - 1);
        return date.toISOString();
      }
      case AffiliatesProgramPeriod.Period7d: {
        const date = new Date(now);
        date.setDate(date.getDate() - 7);
        return date.toISOString();
      }
      case AffiliatesProgramPeriod.Period30d: {
        const date = new Date(now);
        date.setMonth(date.getMonth() - 1);
        return date.toISOString();
      }
      case AffiliatesProgramPeriod.Period90d: {
        const date = new Date(now);
        date.setMonth(date.getMonth() - 3);
        return date.toISOString();
      }
      case AffiliatesProgramPeriod.PeriodAllTime:
        return new Date(0).toISOString(); // The earliest possible date
      default:
        throw new Error("Invalid rolling window value");
    }
  };

  const getEndDate = (): string => {
    // If using custom date range, return the custom end date
    if (isCustomDateRange && customEndDate) {
      return customEndDate.toISOString();
    }

    return new Date().toISOString();
  };

  // TODO: Leverage react-query with a refactor of the chart. Implementation is the same as trading rewards chart
  const fetchMetricData = async () => {
    const endpoint = `${affiliatesBaseUrl}/v1/community/chart-metrics?start_date=${getStartDate()}&end_date=${getEndDate()}`;

    let response;
    try {
      response = await fetch(endpoint, {
        headers: {
          "Content-Type": "application/json",
        },
      });
    } catch (e) {
      if (process.env.NODE_ENV === "development") {
        console.error("API fetch error:", e);
      }
      setMetricData([]);
      return;
    }

    let periodData: IDateStats[];
    try {
      periodData = await response.json();
    } catch (e) {
      if (process.env.NODE_ENV === "development") {
        console.error("Response parsing error:", e);
      }
      setMetricData([]);
      return;
    }

    if (periodData.length) {
      setMetricData(
        periodData
          .sort(
            (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
          )
          .map((m) => ({
            date: new Date(m.date).getTime(),
            cumulativeAmount: Number(m[selectedChartMetric]),
          }))
      );
    } else {
      setMetricData([]);
    }
  };

  return {
    metricData,
    selectedPeriod,
    setSelectedPeriod,
    isCustomDateRange,
    setIsCustomDateRange,
  };
};
