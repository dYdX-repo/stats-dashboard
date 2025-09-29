import "twin.macro";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { curveLinear } from "@visx/curve";
import styled from "styled-components";

import { IProgramStats } from "@/constants/affiliates";
import {
  AffiliatesProgramMetric,
  AffiliatesProgramPeriod,
  affiliatesProgramPeriods,
  type TradingRewardsDatum,
} from "@/constants/charts";
import { TOKEN_DECIMALS } from "@/constants/numbers";
import { timeUnits } from "@/constants/time";

import { useCommunityChart } from "@/hooks/useCommunityChart";
import { useLocaleSeparators } from "@/hooks/useLocaleSeparators";
import { useNow } from "@/hooks/useNow";
import { useBreakpoints } from "@/hooks/useBreakpoints";
import { useDateRange } from "@/contexts/DateRangeContext";

import { layoutMixins } from "@/styles/layoutMixins";

import { OutputType, formatNumberOutput } from "@/components/Output";
import { ToggleGroup } from "@/components/ToggleGroup";
import { TimeSeriesChart } from "@/components/visx/TimeSeriesChart";

import { formatRelativeTime } from "@/lib/dateTime";

type ElementProps = {
  selectedLocale: string;
  slotEmpty: React.ReactNode;
  programStats?: IProgramStats;
};

type StyleProps = {
  className?: string;
};

const PROGRAM_DATA_TIME_RESOLUTION = 1 * timeUnits.hour;

const CHART_STYLES = {
  margin: { left: 32, right: 64, top: 12, bottom: 32 },
  mobileMargin: {
    left: 24,
    right: 48,
    top: 12,
    bottom: 24,
  },
  padding: {
    left: 0.01,
    right: 0.01,
    top: 0.5,
    bottom: 0.01,
  },
};

export const ProgramHistoricalChart = ({
  selectedChartMetric,
  selectedLocale,
  slotEmpty,
  programStats,
  className,
}: ElementProps &
  StyleProps & { selectedChartMetric: AffiliatesProgramMetric }) => {
  const { isMobile } = useBreakpoints();
  const historyStartDate = 1706486400000;
  const now = useNow({ intervalMs: timeUnits.minute });
  const { startDate, endDate, isCustomDateRange } = useDateRange();

  const [isZooming, setIsZooming] = useState(false);
  const [defaultZoomDomain, setDefaultZoomDomain] = useState<
    number | undefined
  >(undefined);

  const { metricData, setSelectedPeriod, selectedPeriod } = useCommunityChart(
    selectedChartMetric,
    startDate,
    endDate
  );

  // Calculate the sum of all values in the current date range
  const totalSumForDateRange = useMemo(() => {
    if (!metricData || metricData.length === 0) {
      return 0;
    }
    return metricData.reduce(
      (sum, dataPoint) => sum + dataPoint.cumulativeAmount,
      0
    );
  }, [metricData]);

  const oldestDataPointDate = metricData[0]?.date;
  const newestDataPointDate = metricData[metricData.length - 1]?.date;

  const chartTitles = {
    [AffiliatesProgramMetric.AffiliateEarnings]: "Affilate Earnings",
    [AffiliatesProgramMetric.ReferredTrades]: "Trades Referred",
    [AffiliatesProgramMetric.ReferredUsers]: "Users Referred",
    [AffiliatesProgramMetric.ReferredVolume]: "Volume Referred",
  };

  const chartDecimals = {
    [AffiliatesProgramMetric.AffiliateEarnings]: TOKEN_DECIMALS,
    [AffiliatesProgramMetric.ReferredTrades]: 0,
    [AffiliatesProgramMetric.ReferredUsers]: 0,
    [AffiliatesProgramMetric.ReferredVolume]: TOKEN_DECIMALS,
  };

  const chartUnit = {
    [AffiliatesProgramMetric.AffiliateEarnings]: "USD",
    [AffiliatesProgramMetric.ReferredTrades]: "",
    [AffiliatesProgramMetric.ReferredUsers]: "",
    [AffiliatesProgramMetric.ReferredVolume]: "USD",
  };

  const msForPeriod = useCallback(
    (period: AffiliatesProgramPeriod, clampMax: boolean = true) => {
      const earliestDatum = oldestDataPointDate ?? Number(historyStartDate);
      const latestDatum = newestDataPointDate ?? now;
      const maxPeriod = latestDatum - earliestDatum;

      switch (period) {
        case AffiliatesProgramPeriod.Period1d:
          return clampMax
            ? Math.min(maxPeriod, 1 * timeUnits.day)
            : 1 * timeUnits.day;
        case AffiliatesProgramPeriod.Period7d:
          return clampMax
            ? Math.min(maxPeriod, 7 * timeUnits.day)
            : 7 * timeUnits.day;
        case AffiliatesProgramPeriod.Period30d:
          return clampMax
            ? Math.min(maxPeriod, 30 * timeUnits.day)
            : 30 * timeUnits.day;
        case AffiliatesProgramPeriod.Period90d:
          return clampMax
            ? Math.min(maxPeriod, 90 * timeUnits.day)
            : 90 * timeUnits.day;
        case AffiliatesProgramPeriod.PeriodAllTime:
        default:
          return maxPeriod;
      }
    },
    [now, historyStartDate, newestDataPointDate, oldestDataPointDate]
  );

  useEffect(() => {
    if (isZooming) {
      setDefaultZoomDomain(undefined);
    } else {
      setDefaultZoomDomain(msForPeriod(selectedPeriod));
    }
  }, [isZooming, msForPeriod, selectedPeriod]);

  const onToggleInteract = () => setIsZooming(false);

  const xAccessorFunc = useCallback(
    (datum: TradingRewardsDatum) => datum.date,
    []
  );
  const yAccessorFunc = useCallback(
    (datum: TradingRewardsDatum) => datum.cumulativeAmount,
    []
  );

  const series = useMemo(
    () => [
      {
        dataKey: "affiliate-program",
        xAccessor: xAccessorFunc,
        yAccessor: yAccessorFunc,
        colorAccessor: () => "var(--trading-rewards-line-color)",
        getCurve: () => curveLinear,
      },
    ],
    [xAccessorFunc, yAccessorFunc]
  );

  const { decimal: decimalSeparator, group: groupSeparator } =
    useLocaleSeparators();
  const renderTooltip = useCallback(() => <div />, []);

  const toggleGroupItems = affiliatesProgramPeriods.map(
    (period: AffiliatesProgramPeriod) => ({
      value: period,
      label:
        period === AffiliatesProgramPeriod.PeriodAllTime
          ? "All"
          : formatRelativeTime(msForPeriod(period, false), {
              locale: selectedLocale,
              relativeToTimestamp: 0,
              largestUnit: "day",
            }),
    })
  );

  return (
    <>
      {metricData.length === 0 ? undefined : (
        <div tw="flex flex-col w-full gap-1">
          <div tw="spacedRow w-full font-medium-book">
            <span tw="h-min text-color-text-1 mobile:text-small notMobile:text-base">
              {chartTitles[selectedChartMetric]}
            </span>

            <ToggleGroup
              items={toggleGroupItems}
              value={isZooming || isCustomDateRange ? "" : selectedPeriod}
              onValueChange={(value) => {
                setSelectedPeriod(value as AffiliatesProgramPeriod);
              }}
              onInteraction={onToggleInteract}
            />
          </div>

          <div tw="flex items-center justify-between w-full mobile:mt-1 notMobile:mt-0 mobile:flex-col mobile:gap-2">
            {programStats && metricData.length > 0 ? (
              <$Value tw="mobile:self-start notMobile:order-first">
                {totalSumForDateRange.toLocaleString("en-US", {
                  minimumFractionDigits: chartDecimals[selectedChartMetric],
                  maximumFractionDigits: chartDecimals[selectedChartMetric],
                })}{" "}
                {chartUnit[selectedChartMetric]}
              </$Value>
            ) : (
              <$Value tw="mobile:self-start notMobile:order-first">-</$Value>
            )}
          </div>
        </div>
      )}
      <TimeSeriesChart
        className={className}
        selectedLocale={selectedLocale}
        data={metricData}
        yAxisOrientation="right"
        margin={isMobile ? CHART_STYLES.mobileMargin : CHART_STYLES.margin}
        padding={CHART_STYLES.padding}
        series={series}
        tickFormatY={(value) =>
          formatNumberOutput(value, OutputType.CompactNumber, {
            decimalSeparator,
            groupSeparator,
            selectedLocale,
            minimumFractionDigits: 0,
            fractionDigits: 0,
            useGrouping: true,
          })
        }
        renderTooltip={renderTooltip}
        slotEmpty={slotEmpty}
        defaultZoomDomain={defaultZoomDomain}
        minZoomDomain={PROGRAM_DATA_TIME_RESOLUTION * 2}
        numGridLines={isMobile ? 3 : 5}
        withGridRows={true}
        tickSpacingX={isMobile ? 80 : 210}
        tickSpacingY={isMobile ? 35 : 50}
      ></TimeSeriesChart>
    </>
  );
};

const $Value = styled.div`
  place-self: start;
  isolation: isolate;

  color: var(--color-text-2);
  font: var(--font-large-book);

  ${layoutMixins.inlineRow}
  flex-basis: 100%;

  @media (max-width: 768px) {
    font: var(--font-base-book);
  }
`;
