import type { TaxBracket } from "./TaxBracket";
import type { TaxBreakdownItem } from "./TaxBreakdownItem";

export interface TaxResultType {
  totalTaxes: number;
  grossIncome: number;
  effectiveRate: number;
  breakdown: TaxBreakdownItem[];
  taxesPerBand: TaxPerBand[];
}

export interface TaxPerBand {
  bracket: TaxBracket;
  tax: number;
}