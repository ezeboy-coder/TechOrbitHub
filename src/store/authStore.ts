import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AuthState, User } from '@/types'

interface AuthStore extends AuthState {
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
  setUser: (user: User | null) => void
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      token: null,
      login: async (email: string, _password: string) => {
        // Mock login - replace with actual API call
        const mockUser: User = {
          id: '1',
          email,
          name: 'John Doe',
          role: 'user',
        }
        const mockToken = 'mock-jwt-token'
        set({
          user: mockUser,
          isAuthenticated: true,
          token: mockToken,
        })
      },
      register: async (email: string, _password: string, name: string) => {
        // Mock register - replace with actual API call
        const mockUser: User = {
          id: '1',
          email,
          name,
          role: 'user',
        }
        const mockToken = 'mock-jwt-token'
        set({
          user: mockUser,
          isAuthenticated: true,
          token: mockToken,
        })
      },
      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          token: null,
        })
      },
      setUser: (user: User | null) => {
        set({ user, isAuthenticated: !!user })
      },
    }),
    {
      name: 'auth-storage',
    }
  )
)

