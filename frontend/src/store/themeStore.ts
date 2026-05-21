import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export const useTheme = create(
  persist(
    (set) => ({
      theme: true,

      setTheme: () => {
        set({ theme: true });
      },
    }),
    {
      name: "theme",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ theme: state.theme }),
    },
  ),
);
