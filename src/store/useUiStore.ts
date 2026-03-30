import { create } from "zustand";

type ThemeMode = "dark" | "light";

type UiState = {
  theme: ThemeMode;
  isDetailOpen: boolean;
  toggleTheme: () => void;
  openDetail: () => void;
  closeDetail: () => void;
  setDetailOpen: (open: boolean) => void;
};

export const useUiStore = create<UiState>((set) => ({
  theme: "dark",
  isDetailOpen: false,
  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === "dark" ? "light" : "dark",
    })),
  openDetail: () => set({ isDetailOpen: true }),
  closeDetail: () => set({ isDetailOpen: false }),
  setDetailOpen: (open) => set({ isDetailOpen: open }),
}));
