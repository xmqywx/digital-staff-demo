import { create } from 'zustand'
import type { DigitalHuman, RuntimeStatus } from '@/types'
import { mockDigitalHumans } from '@/data/digital-humans'

interface DigitalHumansState {
  digitalHumans: DigitalHuman[]
  selectedId: string | null
  getById: (id: string) => DigitalHuman | undefined
  updateStatus: (id: string, status: RuntimeStatus) => void
  remove: (id: string) => void
  add: (dh: DigitalHuman) => void
}

export const useDigitalHumansStore = create<DigitalHumansState>((set, get) => ({
  digitalHumans: mockDigitalHumans,
  selectedId: null,
  getById: (id: string) => get().digitalHumans.find((dh) => dh.id === id),
  updateStatus: (id: string, status: RuntimeStatus) =>
    set((state) => ({
      digitalHumans: state.digitalHumans.map((dh) =>
        dh.id === id ? { ...dh, runtimeStatus: status } : dh
      ),
    })),
  remove: (id: string) =>
    set((state) => ({
      digitalHumans: state.digitalHumans.filter((dh) => dh.id !== id),
    })),
  add: (dh: DigitalHuman) =>
    set((state) => ({
      digitalHumans: [...state.digitalHumans, dh],
    })),
}))
