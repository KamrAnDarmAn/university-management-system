import { toast } from "sonner";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface Credentials {
  id: string;
  password: string;
  role: "ADMIN" | "FACULTY" | "STUDENT";
}
interface User {
  accessLevel: string;
  adminId: string;
  department: string;
  fullName: string;
  id: string;
  recentActivities: any;
  roleTitle: string;
  user: {
    id: string;
    email: string;
    role: "ADMIN" | "STUDENT" | "FACULTY";
    isActive: boolean;
  };
  userId: string;
}
interface Session {
  user: User | null;
  isLoading: boolean;
  error: any;
  login: (
    credentials: Credentials,
  ) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  token: string | null;
}
export const useSession = create<Session>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,

      login: async (credentials: Credentials) => {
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
          if (!result.success) {
            toast.error(result.error);
            return { success: false, message: result.error };
          }
          const { user, token } = result;

          set({ user, token, isLoading: false });
          return { success: true, message: "Logged in successfully." };
        } catch (err: any) {
          set({
            error: err.response?.data?.message || "Login failed",
            isLoading: false,
          });

          return { success: false, message: "Login failed." };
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
