import { Suspense, lazy } from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import { LoadingSpace } from "./components/Loading/LoadingSpinner";
import { QueryClientProvider } from "@tanstack/react-query";
import { appQueryClient } from "./state/appQueryClient";
import "@/styles/constants.css";
import "@/styles/fonts.css";
import "@/styles/web3modal.css";
import { GlobalStyle } from "@/styles/globalStyle";
import { AppThemeAndColorModeProvider } from "./hooks/useAppThemeAndColorMode";
import { HeaderDesktop } from "./layout/Header/HeaderDesktop";
import styled from "styled-components";
import { layoutMixins } from "./styles/layoutMixins";
import { DateRangeProvider } from "./contexts/DateRangeContext";
import { PoweredByFuulFloatingLabel } from "./components/PoweredByFuul";

const AffiliatesPage = lazy(() =>
  import("./pages/affiliates/AffiliatesPage").then((module) => ({
    default: module.AffiliatesPage,
  }))
);

function Content() {
  return (
    <>
      <GlobalStyle />
      <HeaderDesktop />
      <$Main>
        <Suspense fallback={<LoadingSpace id="main" />}>
          <Routes>
            <Route path="/" element={<AffiliatesPage />} />
          </Routes>
          <PoweredByFuulFloatingLabel />
        </Suspense>
      </$Main>
    </>
  );
}

const wrapProvider = (
  Component: React.ComponentType<any>,
  props?: Record<string, unknown>
) => {
  return ({ children }: { children: React.ReactNode }) => (
    <Component {...props}>{children}</Component>
  );
};

const providers = [
  wrapProvider(BrowserRouter),
  wrapProvider(QueryClientProvider, { client: appQueryClient }),
  wrapProvider(AppThemeAndColorModeProvider),
  wrapProvider(DateRangeProvider),
];

const App = () => {
  return [...providers].reverse().reduce(
    (children, Provider) => {
      return <Provider>{children}</Provider>;
    },
    <Content />
  );
};

export default App;

const $Main = styled.main`
  ${layoutMixins.contentSectionAttached}
  box-shadow: none;

  grid-area: Main;

  isolation: isolate;

  position: relative;
`;
