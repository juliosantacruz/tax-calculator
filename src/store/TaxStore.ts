import { getTaxBracketsByYear } from "../features/tax-calculator/services/GetTaxBracketsResponse";
import type { TaxBracket } from "../features/tax-calculator/types/TaxBracket";
import { create } from "zustand"; 
import { handleApiError } from "../features/tax-calculator/utils/errorHandler";
import type { TaxResultType } from "../features/tax-calculator/types/TaxResult";

interface TaxState {
  bracketsByYear: Record<number, TaxBracket[]>;
  isLoading: boolean;
  error: string | null;
  fetchBrackets: (year: number) => Promise<void>;
  result: TaxResultType | null;
  setResult: (result:TaxResultType | null) => void;
}



export const useTaxStore = create<TaxState>((set, get) => ({
  bracketsByYear: {},
  isLoading: false,
  error: null,
  result:null,
  setResult: (result:TaxResultType | null) => set((state) => ({...state, result})),
  fetchBrackets: async (year: number) => {
    if (get().bracketsByYear[year]) return;

    set({ isLoading: true, error: null });

    const result = await getTaxBracketsByYear(year);

    if (result.success && result.data) {
      set((state) => ({
        bracketsByYear: { ...state.bracketsByYear, [year]: result.data! },
        isLoading: false,
      }));
    } else {
      const errorMessage = "Error fetching data";

      // Update state for UI components that might need it (like red borders)
      set({ error: errorMessage, isLoading: false });

      // Global Notification
      handleApiError(errorMessage);
    }
  },
  
}));
