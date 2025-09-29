import { useState } from "react";

import styled from "styled-components";

import { IProgramStats } from "@/constants/affiliates";
import { AffiliatesProgramMetric } from "@/constants/charts";
import { SupportedLocales } from "@/constants/localization";

import { layoutMixins } from "@/styles/layoutMixins";

import { Tabs } from "@/components/Tabs";

import { ProgramHistoricalChart } from "./ProgramHistoricalChart";

interface Props {
  programStats: IProgramStats;
}

export const CommunityChartContainer = ({ programStats }: Props) => {
  const [chartMetric, setChartMetric] = useState(
    AffiliatesProgramMetric.ReferredVolume
  );

  return (
    <div className="mb-1">
      <Tabs
        value={chartMetric}
        onValueChange={(value) =>
          setChartMetric(value as AffiliatesProgramMetric)
        }
        items={[
          {
            value: AffiliatesProgramMetric.ReferredVolume,
            label: "Volume Referred",
          },
          {
            value: AffiliatesProgramMetric.AffiliateEarnings,
            label: "Affiliate Earnings",
          },
          {
            value: AffiliatesProgramMetric.ReferredUsers,
            label: "Users Referred",
          },
          {
            value: AffiliatesProgramMetric.ReferredTrades,
            label: "Trades Referred",
          },
        ]}
      />

      <$ChartContainer className="bg-color-layer-3 p-2">
        <ProgramHistoricalChart
          {...{ programStats }}
          selectedChartMetric={chartMetric}
          selectedLocale={SupportedLocales.EN}
          slotEmpty={
            <div tw="grid cursor-default">
              <$EmptyCard>
                {/* <Icon iconName={IconName.OrderPending} tw="text-[3em]" /> */}
                {"No data available"}
              </$EmptyCard>
            </div>
          }
          tw="mobile:h-[10rem] notMobile:h-20 [--trading-rewards-line-color:--color-positive]"
        />
      </$ChartContainer>
    </div>
  );
};

const $ChartContainer = styled.div`
  ${layoutMixins.contentSectionDetached}
`;

const $EmptyCard = styled.div`
  width: 16.75rem;

  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin: auto;
  gap: 1rem;

  font: var(--font-base-book);
  color: var(--color-text-0);
`;
