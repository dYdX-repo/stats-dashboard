import { Suspense } from "react";
import styled from "styled-components";
import { IProgramStats } from "@/constants/affiliates";
import { useAffiliatesInfo } from "@/hooks/useAffiliatesInfo";
import { layoutMixins } from "@/styles/layoutMixins";
import { LoadingSpace } from "@/components/Loading/LoadingSpinner";
import LastUpdated from "@/views/Affiliates/LastUpdated";
import { ProgramStatsCard } from "@/views/Affiliates/cards/ProgramStatsCard";
import { CommunityChartContainer } from "@/views/Affiliates/community-chart/ProgramChartContainer";
import { AffiliatesLeaderboard } from "@/views/Affiliates/AffiliatesLeaderboard";
import { DateRangePicker } from "@/components/DateRangePicker";
import { useBreakpoints } from "@/hooks/useBreakpoints";

export const AffiliatesPage = () => {
  const { isMobile } = useBreakpoints();

  const { programStatsQuery, lastUpdatedQuery } = useAffiliatesInfo();
  const { data: lastUpdated } = lastUpdatedQuery;
  const { data: programStats } = programStatsQuery;

  return (
    <Suspense fallback={<LoadingSpace id="affiliates" />}>
      <$Page>
        <$Section className="p-1">
          <$Header className="mobile:flex-col mobile:items-start notMobile:items-end">
            <$Title>dYdX Affiliate Program Stats</$Title>
            {lastUpdated ? (
              <LastUpdated lastUpdatedDate={new Date(lastUpdated)} />
            ) : (
              <$Container>
                <span className="text-color-text-1">-</span>
              </$Container>
            )}
          </$Header>

          <ProgramStatsCard
            className="mt-0.5 h-fit notTablet:h-full"
            programStats={programStats as IProgramStats}
          />

          <div className="w-full flex justify-end">
            <DateRangePicker className={isMobile ? "w-full" : ""} />
          </div>

          <$ContentAttached>
            <CommunityChartContainer {...{ programStats }} />
          </$ContentAttached>

          <AffiliatesLeaderboard />
        </$Section>
      </$Page>
    </Suspense>
  );
};

const $Page = styled.div`
  ${layoutMixins.contentContainerPage}
  background-image: url('/wave.svg');
  background-size: cover;
`;

const $Header = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
  gap: 0.5rem;
`;

const $Title = styled.div`
  font-size: 2rem;
`;

const $ContentAttached = styled.div`
  width: 100%;
  overflow: auto;
`;

const $Section = styled.section`
  ${layoutMixins.contentSectionDetached}
  ${layoutMixins.flexColumn}
  gap: 1rem;
  padding: 0 4rem;

  @media (max-width: 768px) {
    padding: 0 2rem;
  }
`;

const $Container = styled.div`
  display: flex;
  justify-content: flex-end;
  font-family: "Inter", sans-serif;
`;
