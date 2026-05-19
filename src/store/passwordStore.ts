import { create } from "zustand"

interface PasswordState {
  showPassword: boolean
  togglePassword: () => void
}

export const usePasswordStore =
  create<PasswordState>((set) => ({
    showPassword: false,

    togglePassword: () =>
      set((state) => ({
        showPassword: !state.showPassword,
      })),
  }))