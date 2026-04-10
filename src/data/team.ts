import type { TeamMember } from '@/types'

export const mockTeamMembers: TeamMember[] = [
  {
    id: 'user-001',
    name: 'Kris Wang',
    email: 'kris.wang@yepai.io',
    role: 'owner',
    avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=neo',
    lastActive: '2026-04-10T09:15:00Z',
  },
  {
    id: 'user-002',
    name: 'Sarah Chen',
    email: 'sarah@acme.com',
    role: 'admin',
    avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=sarah',
    lastActive: '2026-04-10T08:45:00Z',
  },
  {
    id: 'user-003',
    name: 'Mike Johnson',
    email: 'mike@acme.com',
    role: 'member',
    avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=mike',
    lastActive: '2026-04-10T07:30:00Z',
  },
  {
    id: 'user-004',
    name: 'Lisa Wang',
    email: 'lisa@acme.com',
    role: 'viewer',
    avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=lisa',
    lastActive: '2026-04-09T16:00:00Z',
  },
]
