import { create } from 'zustand'

interface AuthState {
  isLoggedIn: boolean
  user: { name: string; email: string; avatarUrl: string; role: string } | null
  tenant: { name: string; plan: string; slug: string } | null
  login: () => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  isLoggedIn: false,
  user: null,
  tenant: null,
  login: () => set({
    isLoggedIn: true,
    user: { name: 'Kris Wang', email: 'kris.wang@yepai.io', avatarUrl: '', role: 'owner' },
    tenant: { name: 'Acme Corp', plan: 'pro', slug: 'acme' },
  }),
  logout: () => set({ isLoggedIn: false, user: null, tenant: null }),
}))
