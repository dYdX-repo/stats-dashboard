export enum SupportedLocales {
  EN = "en",
  ZH_CN = "zh-CN",
  JA = "ja",
  KO = "ko",
  RU = "ru",
  TR = "tr",
  FR = "fr",
  PT = "pt",
  ES = "es",
  DE = "de",
}

export const SUPPORTED_LOCALE_BASE_TAGS = {
  [SupportedLocales.EN]: "en",
  [SupportedLocales.ZH_CN]: "zh",
  [SupportedLocales.JA]: "ja",
  [SupportedLocales.KO]: "ko",
  [SupportedLocales.RU]: "ru",
  [SupportedLocales.TR]: "tr",
  [SupportedLocales.FR]: "fr",
  [SupportedLocales.PT]: "pt",
  [SupportedLocales.ES]: "es",
  [SupportedLocales.DE]: "de",
};

export const SUPPORTED_BASE_TAGS_LOCALE_MAPPING = Object.fromEntries(
  Object.entries(SUPPORTED_LOCALE_BASE_TAGS).map(([locale, baseTag]) => [
    baseTag,
    locale,
  ])
);
