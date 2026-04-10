export interface Subscription {
  id: string
  digitalHumanName: string
  category: string
  provider: string
  plan: string
  status: 'active' | 'cancelled' | 'expired'
  subscribedAt: string
  channelsUsed: number
  totalConversations: number
  monthlyCredits: number
}

export const mockSubscriptions: Subscription[] = [
  {
    id: 'sub-001',
    digitalHumanName: 'Customer Support Pro',
    category: 'Support',
    provider: 'Digital Staff Team',
    plan: '$9/mo',
    status: 'active',
    subscribedAt: '2026-02-15',
    channelsUsed: 3,
    totalConversations: 1240,
    monthlyCredits: 5000,
  },
  {
    id: 'sub-002',
    digitalHumanName: 'Legal Research Assistant',
    category: 'Legal',
    provider: 'LegalTech Labs',
    plan: '$19/mo',
    status: 'active',
    subscribedAt: '2026-03-01',
    channelsUsed: 1,
    totalConversations: 89,
    monthlyCredits: 3000,
  },
  {
    id: 'sub-003',
    digitalHumanName: 'Social Media Manager',
    category: 'Marketing',
    provider: 'Digital Staff Team',
    plan: 'Free',
    status: 'active',
    subscribedAt: '2026-03-20',
    channelsUsed: 2,
    totalConversations: 356,
    monthlyCredits: 1000,
  },
  {
    id: 'sub-004',
    digitalHumanName: 'Sales Outreach Bot',
    category: 'Sales',
    provider: 'GrowthTools',
    plan: '$12/mo',
    status: 'cancelled',
    subscribedAt: '2026-01-10',
    channelsUsed: 0,
    totalConversations: 45,
    monthlyCredits: 0,
  },
]
