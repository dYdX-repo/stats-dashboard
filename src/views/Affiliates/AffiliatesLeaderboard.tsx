import { useState } from "react";

import styled, { css } from "styled-components";
import tw from "twin.macro";

import { IAffiliateStats } from "@/constants/affiliates";
import { ButtonAction } from "@/constants/buttons";

import { useAffiliatesLeaderboard } from "@/hooks/useAffiliatesLeaderboard";
import { useBreakpoints } from "@/hooks/useBreakpoints";
import { useDateRange } from "@/contexts/DateRangeContext";

import breakpoints from "@/styles/breakpoints";
import { layoutMixins } from "@/styles/layoutMixins";
import { tradeViewMixins } from "@/styles/tradeViewMixins";

import { Button } from "@/components/Button";
import { ContentSectionHeader } from "@/components/ContentSectionHeader";
import { Output, OutputType } from "@/components/Output";
import { AllTableProps, Table, type ColumnDef } from "@/components/Table";
import { TableCell } from "@/components/Table/TableCell";
import { ToggleGroup } from "@/components/ToggleGroup";
import { Toolbar } from "@/components/Toolbar";

enum AffiliateEpochsFilter {
  ALL = "all",
}

export const AFFILIATE_FILTERS_OPTIONS: Record<
  AffiliateEpochsFilter,
  {
    label?: string;
  }
> = {
  [AffiliateEpochsFilter.ALL]: {
    label: "All time",
  },
};

interface IAffiliatesFilterProps {
  selectedFilter: AffiliateEpochsFilter;
  filters: AffiliateEpochsFilter[];
  onChangeFilter: (filter: AffiliateEpochsFilter) => void;
  compactLayout?: boolean;
}

const AffiliatesFilter = ({
  selectedFilter,
  filters,
  onChangeFilter,
  compactLayout = false,
}: IAffiliatesFilterProps) => {
  const { startDate, endDate, isCustomDateRange, clearDateRange } =
    useDateRange();

  const handleFilterChange = (filter: AffiliateEpochsFilter) => {
    if (isCustomDateRange) {
      clearDateRange();
    }
    onChangeFilter(filter);
  };

  const getFilterLabel = (filter: AffiliateEpochsFilter) => {
    if (
      filter === AffiliateEpochsFilter.ALL &&
      isCustomDateRange &&
      startDate &&
      endDate
    ) {
      return `Custom range: ${startDate.toLocaleDateString("en-US", {
        timeZone: "UTC",
        month: "2-digit",
        day: "2-digit",
        year: "numeric",
      })} - ${endDate.toLocaleDateString("en-US", {
        timeZone: "UTC",
        month: "2-digit",
        day: "2-digit",
        year: "numeric",
      })}`;
    }
    return AFFILIATE_FILTERS_OPTIONS[filter].label;
  };

  return (
    <$AffiliatesFilter $compactLayout={compactLayout}>
      <div tw="row">
        <$ToggleGroupContainer $compactLayout={compactLayout}>
          <$ToggleGroup
            items={Object.values(filters).map((value) => ({
              label: getFilterLabel(value),
              value,
            }))}
            value={selectedFilter}
            onValueChange={handleFilterChange}
          />
        </$ToggleGroupContainer>
      </div>
    </$AffiliatesFilter>
  );
};

interface IAffiliatesLeaderboardProps {
  className?: string;
}

export const AffiliatesLeaderboard = ({
  className,
}: IAffiliatesLeaderboardProps) => {
  const { isTablet } = useBreakpoints();
  const affiliatesFilters = Object.values(AffiliateEpochsFilter);
  const [epochFilter, setEpochFilter] = useState<AffiliateEpochsFilter>(
    AffiliateEpochsFilter.ALL
  );
  const { affiliates, total, setPage } = useAffiliatesLeaderboard();

  const handleLoadMore = () => {
    setPage((prev) => prev + 1);
  };

  const columns: ColumnDef<IAffiliateStats>[] = isTablet
    ? [
        {
          columnKey: "rank",
          label: "Rank",
          renderCell: ({ rank }) => {
            return <TableCell className="align-center flex">{rank}</TableCell>;
          },
          allowsSorting: false,
        },
        {
          columnKey: "account",
          label: "Account",
          allowsSorting: false,

          renderCell: ({ code }) => (
            <$AccountOutput type={OutputType.Text} value={code} />
          ),
        },
        {
          columnKey: "total-earnings",
          label: "Total",
          allowsSorting: false,

          renderCell: ({ totalEarnings, totalReferredUsers }) => (
            <TableCell className="flex flex-col justify-start text-end">
              <div className="w-full">
                <$EarningsOutput
                  type={OutputType.CompactFiat}
                  value={totalEarnings}
                  slotRight={
                    <span className="ml-0.25 text-color-text-2">Earnings</span>
                  }
                />
              </div>
              <div className="w-full text-color-text-0">
                {totalReferredUsers.toLocaleString()} Users Referred
              </div>
            </TableCell>
          ),
        },
      ]
    : [
        {
          columnKey: "rank",
          label: "Rank",
          allowsSorting: false,
          renderCell: ({ rank }) => (
            <TableCell className="align-center flex text-color-text-1 font-base-medium">
              {rank}
            </TableCell>
          ),
        },
        {
          columnKey: "account",
          label: "Account",
          allowsSorting: false,

          renderCell: ({ code }) => (
            <$AccountOutput type={OutputType.Text} value={code} />
          ),
        },
        {
          columnKey: "total-earnings",
          label: "Total Earnings",
          allowsSorting: false,

          renderCell: ({ totalEarnings }) => (
            <$EarningsOutput
              type={OutputType.CompactFiat}
              value={totalEarnings}
            />
          ),
        },
        {
          columnKey: "ref-vol",
          label: "Volume Referred",
          allowsSorting: false,

          renderCell: ({ referredVolume }) => (
            <$NumberOutput
              type={OutputType.CompactFiat}
              value={referredVolume}
            />
          ),
        } as ColumnDef<IAffiliateStats>,

        {
          columnKey: "ref-fees",
          label: "Fees Referred",
          allowsSorting: false,
          renderCell: ({ referredFees }) => (
            <$NumberOutput type={OutputType.CompactFiat} value={referredFees} />
          ),
        } as ColumnDef<IAffiliateStats>,

        {
          columnKey: "total-referred-users",
          label: "Users Referred",
          allowsSorting: false,
          renderCell: ({ totalReferredUsers }) => (
            <$NumberOutput
              type={OutputType.Number}
              value={totalReferredUsers}
            />
          ),
        },
      ];

  const setFilter = (newFilter: AffiliateEpochsFilter) => {
    setEpochFilter(newFilter);
  };

  return (
    <div className="flex flex-col gap-y-1">
      <div>
        <ContentSectionHeader title={"Leaderboard"} />
        <$Toolbar>
          <AffiliatesFilter
            compactLayout
            selectedFilter={epochFilter}
            filters={affiliatesFilters}
            onChangeFilter={setFilter}
          />
        </$Toolbar>

        <$TableContainer>
          <$Table
            withInnerBorders
            data={affiliates}
            getRowKey={(row: IAffiliateStats) => row.rank}
            label={"Leaderboard"}
            columns={columns}
            paginationBehavior="showAll"
            className={className}
          />
        </$TableContainer>
      </div>
      {affiliates.length < total && (
        <Button
          action={ButtonAction.Secondary}
          className="notTablet:mx-auto"
          onClick={handleLoadMore}
        >
          Load more
        </Button>
      )}
    </div>
  );
};

const $Toolbar = styled(Toolbar)`
  max-width: 100vw;
  overflow: hidden;
  margin-bottom: 0.625rem;
  padding-left: 1rem;
  padding-right: 1rem;
`;

const $TableContainer = styled.div`
  width: 100%;
  overflow: auto;
`;

const $Table = styled(Table)<AllTableProps<any>>`
  ${tradeViewMixins.horizontalTable}

  th {
    background: var(--color-layer-2);
  }
`;

const $AccountOutput = tw(Output)`font-base-medium text-color-text-1`;

const $NumberOutput = tw(Output)`font-base-medium text-color-text-1`;

const $EarningsOutput = styled(Output)`
  color: var(--color-positive);
  font: var(--font-base-medium);
`;

const $AffiliatesFilter = styled.div<{ $compactLayout: boolean }>`
  display: flex;
  flex-direction: ${({ $compactLayout }) =>
    $compactLayout ? "row" : "column"};
  justify-content: space-between;
  gap: 0.75rem;
  flex: 1;
  overflow: hidden;
  padding: 0;
  ${({ $compactLayout }) =>
    $compactLayout &&
    css`
      @media ${breakpoints.mobile} {
        flex-direction: column;
      }
    `};
`;

const $ToggleGroupContainer = styled.div<{ $compactLayout: boolean }>`
  ${layoutMixins.row}
  justify-content: space-between;
  overflow-x: hidden;
  position: relative;
  --toggle-group-paddingRight: 0.75rem;

  &:after {
    content: "";
    position: absolute;
    right: 0;
    top: 0;
    bottom: 0;
    width: var(--toggle-group-paddingRight);
    background: linear-gradient(
      to right,
      transparent 10%,
      var(--color-layer-2)
    );
  }

  ${({ $compactLayout }) =>
    $compactLayout &&
    css`
      & button {
        --button-toggle-off-backgroundColor: ${({ theme }) =>
          theme.toggleBackground};
        --button-toggle-off-textColor: ${({ theme }) => theme.textSecondary};
        --border-color: ${({ theme }) => theme.layer6};
        --button-height: 2rem;
        --button-padding: 0 0.625rem;
        --button-font: var(--font-small-book);
      }
    `}
`;

const $ToggleGroup = styled(ToggleGroup)`
  overflow-x: auto;
  padding-right: var(--toggle-group-paddingRight);
` as typeof ToggleGroup;
