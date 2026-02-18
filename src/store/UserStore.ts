import { create } from "zustand";

interface UserState {
  isDarkTheme: boolean;
  setTheme: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  isDarkTheme: false,
  setTheme: () => set((state) => ({ isDarkTheme: !state.isDarkTheme })),
}));
