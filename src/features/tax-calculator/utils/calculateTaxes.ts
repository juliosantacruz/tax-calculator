import type { TaxBracket } from "../types/TaxBracket"
import type { TaxBreakdownItem } from "../types/TaxBreakdownItem"
import type { TaxCalculationResult } from "../types/TaxCalculationResult"

 

export const calculateTaxes = ( income: number, brackets: TaxBracket[] ): TaxCalculationResult => {
  if (income <= 0) {
    return {
      totalTaxes: 0,
      effectiveRate: 0,
      breakdown: [],
    }
  }

  let totalTaxes = 0
  const breakdown: TaxBreakdownItem[] = []

  for (const bracket of brackets) {
    const { min, max, rate } = bracket

    if (income <= min) continue

    const upperLimit = max ?? income
    const taxableAmount = Math.min(income, upperLimit) - min

    if (taxableAmount <= 0) continue

    const taxPaid = taxableAmount * rate

    totalTaxes += taxPaid

    breakdown.push({
      bracket,
      taxableAmount,
      taxPaid,
    })
  }

  const effectiveRate = totalTaxes / income

  return {
    totalTaxes,
    effectiveRate,
    breakdown,
  }
}
