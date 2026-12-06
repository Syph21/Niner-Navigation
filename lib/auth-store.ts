import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import AsyncStorage from '@react-native-async-storage/async-storage'

// ---------------------------------------------------------------------------
// AsyncStorage wrapper for zustand persist middleware
// ---------------------------------------------------------------------------

const zustandStorage = {
  getItem: async (name: string) => {
    const raw = await AsyncStorage.getItem(name)
    if (!raw) return null
    try {
      return JSON.parse(raw)
    } catch {
      return null
    }
  },
  setItem: async (name: string, value: any) => {
    await AsyncStorage.setItem(name, JSON.stringify(value))
  },
  removeItem: async (name: string) => {
    await AsyncStorage.removeItem(name)
  },
}

export type AuthMode = 'authenticated' | 'guest' | null

interface AuthState {
  // Session / user
  user: { id: string; email: string | null } | null
  mode: AuthMode
  isHydrated: boolean
  isAuthenticated: boolean

  // Actions
  setHydrated: () => void
  setUser: (user: { id: string; email: string | null } | null) => void
  setGuest: () => void
  signOut: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      mode: null,
      isHydrated: false,
      isAuthenticated: false,

      setHydrated: () => set({ isHydrated: true }),

      setUser: (user) =>
        set({
          user,
          mode: user ? 'authenticated' : null,
          isAuthenticated: Boolean(user),
        }),

      setGuest: () =>
        set({
          user: { id: 'guest', email: null },
          mode: 'guest',
          isAuthenticated: true,
        }),

      signOut: () =>
        set({
          user: null,
          mode: null,
          isAuthenticated: false,
        }),
    }),
    {
      name: 'niner-auth-storage',
      storage: zustandStorage,
    }
  )
)