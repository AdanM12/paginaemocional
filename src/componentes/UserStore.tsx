import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface UserData {
  email: string | null;
  name: string | null;
}

export interface UserStore extends UserData {
  setEmail: (email: string | null) => void;
  setName: (name: string | null) => void;
  resetUser: () => void;
}

export const useUserData = create<UserStore>()(
  persist(
    (set) => ({
      email: null,
      name: null,
      profilePictureUrl: null,

      setEmail: (email) => set({ email }),
      setName: (name) => set({ name }),

      resetUser: () =>
        set({
          email: null,
          name: null,
        }),
    }),
    {
      name: "user-store",
    }
  )
);