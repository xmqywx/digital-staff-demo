import type { Invoice, PlanTier } from '@/types'

export const currentPlan = {
  tier: 'pro' as PlanTier,
  price: 299,
  limits: {
    maxDigitalHumans: 10,
    maxMessagesPerDay: 5000,
    maxCreditsPerMonth: 50000,
    maxChannels: 5,
  },
  usage: {
    digitalHumans: 5,
    todayMessages: 3200,
    monthCredits: 41200,
  },
}

export const mockInvoices: Invoice[] = [
  {
    id: 'inv-001',
    date: '2026-04-01T00:00:00Z',
    amount: 299,
    plan: 'Growth',
    status: 'pending',
  },
  {
    id: 'inv-002',
    date: '2026-03-01T00:00:00Z',
    amount: 299,
    plan: 'Growth',
    status: 'paid',
  },
  {
    id: 'inv-003',
    date: '2026-02-01T00:00:00Z',
    amount: 299,
    plan: 'Growth',
    status: 'paid',
  },
  {
    id: 'inv-004',
    date: '2026-01-01T00:00:00Z',
    amount: 299,
    plan: 'Growth',
    status: 'paid',
  },
  {
    id: 'inv-005',
    date: '2025-12-01T00:00:00Z',
    amount: 299,
    plan: 'Growth',
    status: 'paid',
  },
]
