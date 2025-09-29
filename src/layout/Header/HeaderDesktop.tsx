import styled, { css } from "styled-components";
import { Link, useLocation } from "react-router-dom";
import { LogoShortIcon } from "@/icons/logo-short";
import breakpoints from "@/styles/breakpoints";
import { layoutMixins } from "@/styles/layoutMixins";

export const HeaderDesktop = () => {
  const location = useLocation();

  return (
    <$Header $uiRefreshEnabled={false}>
      <$LogoLink>
        <LogoShortIcon />
      </$LogoLink>

      <$Navigation>
        <$NavLink to="/" $isActive={location.pathname === "/"}>
          Stats
        </$NavLink>
      </$Navigation>
    </$Header>
  );
};

const $Header = styled.header<{
  $uiRefreshEnabled: boolean;
}>`
  --header-horizontal-padding-mobile: 0.5rem;
  --trigger-height: 2.25rem;
  --logo-width: 3.5rem;

  ${layoutMixins.container}
  ${layoutMixins.stickyHeader}
  ${layoutMixins.scrollSnapItem}
  backdrop-filter: none;

  height: var(--page-currentHeaderHeight);

  grid-area: Header;

  display: flex;
  align-items: stretch;
  justify-content: space-between;

  z-index: 2;

  @media ${breakpoints.tablet} {
    --trigger-height: 3rem;
  }

  @media ${breakpoints.mobile} {
    --navBefore-width: 7rem;
  }

  font-size: 0.9375rem;

  &:before {
    --backdrop-filter: blur(10px);
    -webkit-backdrop-filter: var(--backdrop-filter);
    backdrop-filter: var(--backdrop-filter);
  }
`;

const $LogoLink = styled.div`
  display: flex;
  align-self: stretch;
  padding: 1rem;

  > svg {
    margin: auto;
    width: auto;
    height: 1.5rem;
  }
`;

const $Navigation = styled.nav`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0 1rem;
`;

const $NavLink = styled(Link)<{ $isActive: boolean }>`
  padding: 0.5rem 1rem;
  text-decoration: none;
  color: var(--color-text-0);
  border-radius: 0.5rem;
  transition: all 0.2s ease;

  ${({ $isActive }) =>
    $isActive &&
    css`
      background-color: var(--color-layer-2);
      color: var(--color-text-1);
    `}

  &:hover {
    background-color: var(--color-layer-1);
    color: var(--color-text-1);
  }
`;
