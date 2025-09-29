import styled from "styled-components";

import { IProgramStats } from "@/constants/affiliates";

import { useBreakpoints } from "@/hooks/useBreakpoints";

import { OutputType } from "@/components/Output";

import { BorderStatCell, StatCell } from "../StatBox";

interface IProgramStatsProps {
  className?: string;
  programStats: IProgramStats;
}

const MobileView = ({ programStats }: { programStats: IProgramStats }) => {
  return (
    <div className="flex flex-wrap items-center justify-between">
      <MobileStatsHeader className="flex w-full justify-between gap-1 divide-y p-1">
        <StatCell
          valueSize="large"
          className="relative"
          title={"Affiliate Earnings"}
          outputType={OutputType.CompactFiat}
          value={programStats?.totalEarnings}
        />

        <StatCell
          valueSize="large"
          className="text-[26px] font-bold"
          title={"Total Affiliates"}
        >
          {programStats?.totalAffiliates.toLocaleString("en-US", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
          })}
        </StatCell>
      </MobileStatsHeader>
      <div className="flex w-full flex-wrap justify-between">
        <BorderStatCell
          border={["bottom", "right"]}
          className="w-6/12 p-1"
          title={"Volume Referred"}
          outputType={OutputType.CompactFiat}
          value={programStats?.referredVolume}
        />
        <BorderStatCell
          border={["bottom"]}
          className="w-6/12 p-1"
          title={"Fees Referred"}
          outputType={OutputType.CompactFiat}
          value={programStats?.referredFees}
        />
        <BorderStatCell
          border={["right"]}
          className="w-6/12 p-1"
          title={"Users Referred"}
        >
          {programStats?.totalReferredUsers.toLocaleString("en-US", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
          })}
        </BorderStatCell>
        <StatCell
          className="w-6/12 p-1"
          title={"Trades Referred"}
          value={programStats?.referredTrades}
        >
          {programStats?.referredTrades.toLocaleString("en-US", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
          })}
        </StatCell>
      </div>
    </div>
  );
};

const DesktopView = ({ programStats }: { programStats: IProgramStats }) => {
  return (
    <div className="flex flex-col gap-y-1 p-1">
      <div className="flex gap-x-8">
        <StatCell
          valueSize="large"
          className="relative inline-block"
          title={"Affiliate Earnings"}
          outputType={OutputType.CompactFiat}
          value={programStats?.totalEarnings}
        />

        <StatCell
          valueSize="large"
          className="text-[26px] font-bold"
          title={"Total Affiliates"}
        >
          {programStats?.totalAffiliates.toLocaleString("en-US", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
          })}
        </StatCell>
      </div>
      <div className="flex">
        <BorderStatCell
          border={["right"]}
          className="pr-1"
          outputType={OutputType.CompactFiat}
          title={"Volume Referred"}
          value={programStats?.referredVolume}
        />
        <BorderStatCell
          border={["right"]}
          className="px-1"
          title={"Fees Referred"}
          outputType={OutputType.CompactFiat}
          value={programStats?.referredFees}
        />
        <BorderStatCell
          border={["right"]}
          className="px-1"
          title={"Users Referred"}
        >
          {programStats?.totalReferredUsers.toLocaleString("en-US", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
          })}
        </BorderStatCell>
        <StatCell className="px-1" title={"Trades Referred"}>
          {programStats?.referredTrades.toLocaleString("en-US", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
          })}
        </StatCell>
      </div>
    </div>
  );
};

export const ProgramStatsCard = ({
  className,
  programStats,
}: IProgramStatsProps) => {
  const { isNotTablet } = useBreakpoints();

  return (
    <div className={`rounded-0.625 bg-color-layer-3 ${className}`}>
      {isNotTablet ? (
        <DesktopView programStats={programStats} />
      ) : (
        <MobileView programStats={programStats} />
      )}
    </div>
  );
};

const MobileStatsHeader = styled.div`
  border-bottom: 1px solid var(--color-border);
`;
