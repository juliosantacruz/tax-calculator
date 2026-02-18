import type { ApiResult } from "../types/ApiResults";
import type { TaxBracket } from "../types/TaxBracket"; 
import { apiClient } from "./TaxApi";

interface TaxBracketsResponse {
  tax_brackets: TaxBracket[];
}

export const getTaxBracketsByYear = async (
  year: number
): Promise<ApiResult<TaxBracket[]>> => {
  try {
    const response = await apiClient.get<TaxBracketsResponse>(
      `/tax-calculator/tax-year/${year}`
    )

    return {
      success: true,
      data: response.data.tax_brackets,
    }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    const backendError = error.response?.data?.errors?.[0]

    return {
      success: false,
      errorCode: backendError?.code,
      message:
        backendError?.message ??
        "Unable to fetch tax brackets. Please try again.",
    }
  }
}
