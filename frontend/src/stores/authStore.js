import { create } from "zustand";

export const useAuthStore = create((set) => ({
  user: null,
  loading: false,
  error: "",
  login: async (userCredObj) => {
    //{ email,password}
    set({ loading: true, error: "" });
    try {
      const res = await fetch("http://localhost:5001/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // if not, browser will ignore cookie
        body: JSON.stringify(userCredObj),
      });

      const data = await res.json(); //{success,message}

      if (!res.ok) {
        set({ loading: false, error: data.message });
        return false;
      }

      set({ user: data.user, loading: false });
      return true;
    } catch (err) {
      set({
        loading: false,
        error: "Cannot reach the server. Please try again",
      });
    }
  },

  logout: async () => {
    set({ loading: true, error: "" });
    try {
      const res = await fetch("http://localhost:5001/api/auth/logout", {
        method: "POST",
        credentials: "include", // if not, browser will ignore cookie
      });

      if (!res.ok) {
        set({ loading: false, error: "Logout failed" });
        return false;
      }

      set({ user: null, loading: false });
      return true;
    } catch (err) {
      set({
        loading: false,
        error: "Cannot reach the server. Please try again",
      });
      return false
    }
  },
}));
