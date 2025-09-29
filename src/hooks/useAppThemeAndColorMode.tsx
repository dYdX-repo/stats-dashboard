import { ThemeProvider } from "styled-components";

import { ClassicThemeBase } from "@/styles/themes";

export const AppThemeAndColorModeProvider = ({ ...props }) => {
  return <ThemeProvider theme={useAppThemeAndColorModeContext()} {...props} />;
};

export const useAppThemeAndColorModeContext = () => {
  return ClassicThemeBase(false);
};
