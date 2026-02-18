import type { TaxBreakdownItem } from "./TaxBreakdownItem"

export interface TaxCalculationResult {
  totalTaxes: number
  effectiveRate: number
  breakdown: TaxBreakdownItem[]
}
