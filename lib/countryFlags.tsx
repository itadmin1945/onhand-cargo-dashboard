import countries from "i18n-iso-countries";
import en from "i18n-iso-countries/langs/en.json";

countries.registerLocale(en);

export function getCountryFlag(country: string): string {
  const code = countries.getAlpha2Code(country.trim(), "en");
  return code ? code.toLowerCase() : "";
}