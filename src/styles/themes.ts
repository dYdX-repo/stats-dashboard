import {
  BrightnessFilterToken,
  ColorToken,
  OpacityToken,
} from "@/constants/styles/base";
import type { ThemeColorBase } from "@/constants/styles/colors";
import { generateFadedColorVariant } from "@/lib/styles";

export const ClassicThemeBase: (uiRefreshEnabled: boolean) => ThemeColorBase = (
  uiRefreshEnabled: boolean
) => ({
  black: ColorToken.Black,
  white: ColorToken.White,
  green: uiRefreshEnabled ? ColorToken.Green3 : ColorToken.Green2,
  red: ColorToken.Red2,

  whiteFaded: generateFadedColorVariant(
    ColorToken.White,
    OpacityToken.Opacity16
  ),

  layer0: ColorToken.GrayBlue7,
  layer1: ColorToken.GrayBlue6,
  layer2: ColorToken.GrayBlue5,
  layer3: ColorToken.GrayBlue4,
  layer4: ColorToken.GrayBlue3,
  layer5: ColorToken.GrayBlue2,
  layer6: ColorToken.GrayBlue1,
  layer7: ColorToken.GrayBlue0,

  borderDefault: ColorToken.GrayBlue2,
  borderDestructive: generateFadedColorVariant(
    ColorToken.Red2,
    OpacityToken.Opacity20
  ),
  borderButton: generateFadedColorVariant(
    ColorToken.White,
    OpacityToken.Opacity20
  ),

  textPrimary: ColorToken.LightGray2,
  textSecondary: ColorToken.GrayPurple1,
  textTertiary: ColorToken.GrayPurple2,
  textButton: ColorToken.LightGray2,

  gradientBase0: ColorToken.DarkGray10,
  gradientBase1: ColorToken.GrayBlue2,

  accent: ColorToken.Purple1,
  accentFaded: generateFadedColorVariant(
    ColorToken.Purple1,
    OpacityToken.Opacity16
  ),
  favorite: ColorToken.Yellow0,

  success: uiRefreshEnabled ? ColorToken.Green3 : ColorToken.Green2,
  warning: ColorToken.Yellow0,
  error: ColorToken.Red2,
  successFaded: generateFadedColorVariant(
    uiRefreshEnabled ? ColorToken.Green3 : ColorToken.Green2,
    OpacityToken.Opacity16
  ),
  warningFaded: generateFadedColorVariant(
    ColorToken.Yellow0,
    OpacityToken.Opacity16
  ),
  errorFaded: generateFadedColorVariant(
    ColorToken.Red2,
    OpacityToken.Opacity16
  ),

  positive: uiRefreshEnabled ? ColorToken.Green3 : ColorToken.Green2,
  negative: ColorToken.Red2,
  positiveDark: ColorToken.Green6,
  negativeDark: ColorToken.Red4,
  positiveFaded: generateFadedColorVariant(
    uiRefreshEnabled ? ColorToken.Green3 : ColorToken.Green2,
    OpacityToken.Opacity16
  ),
  negativeFaded: generateFadedColorVariant(
    ColorToken.Red2,
    OpacityToken.Opacity16
  ),

  riskLow: uiRefreshEnabled ? ColorToken.Green3 : ColorToken.Green2,
  riskMedium: ColorToken.Yellow0,
  riskHigh: ColorToken.Red2,

  logoFill: ColorToken.White,
  profileYellow: ColorToken.Yellow1,
  profileRed: ColorToken.Red2,

  inputBackground: ColorToken.GrayBlue3,
  popoverBackground: generateFadedColorVariant(
    ColorToken.GrayBlue4,
    OpacityToken.Opacity90
  ),
  toggleBackground: ColorToken.GrayBlue3,
  tooltipBackground: generateFadedColorVariant(
    ColorToken.GrayBlue3,
    OpacityToken.Opacity66
  ),

  hoverFilterBase: BrightnessFilterToken.Lighten10,
  hoverFilterVariant: BrightnessFilterToken.Lighten10,
  activeFilter: BrightnessFilterToken.Darken10,
  overlayFilter: BrightnessFilterToken.Darken30,
});
