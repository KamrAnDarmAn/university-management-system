import { toast } from "sonner";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const useSession = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,

      login: async (credentials: { id: string; password: string }) => {
        set({ isLoading: true, error: null });
        try {
          // Replace with your actual backend login URL
          const response = await fetch("http://localhost:4000/api/auth/login", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(credentials),
          });
          const result = await response.json();
          if (!result.success) toast.error(result.error);
          const { user, token } = result;

          console.log("USER|TOKEN", user, token);

          set({ user, token, isLoading: false });
        } catch (err) {
          set({
            error: err.response?.data?.message || "Login failed",
            isLoading: false,
          });
        }
      },

      logout: () => {
        set({ user: null, token: null, error: null });
        // sessionStorage is automatically updated by the middleware
      },
    }),
    {
      name: "auth-session",
      // CRITICAL CHANGE: Use sessionStorage instead of localStorage
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({ token: state.token, user: state.user }),
    },
  ),
);
