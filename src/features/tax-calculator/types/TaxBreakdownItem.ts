import type { TaxBracket } from "./TaxBracket"

export interface TaxBreakdownItem {
  bracket: TaxBracket
  taxableAmount: number
  taxPaid: number
}