import { SUPPORTED_TAX_YEARS, type SupportedTaxYear } from "../config/suportedYears"

 

export const isSupportedTaxYear = (year: number): boolean => {
  return SUPPORTED_TAX_YEARS.includes(year as SupportedTaxYear)
}