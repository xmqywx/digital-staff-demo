export interface AdminTenant {
  id: string
  name: string
  slug: string
  plan: 'free' | 'pro' | 'enterprise'
  status: 'active' | 'frozen' | 'overdue'
  ownerName: string
  ownerEmail: string
  memberCount: number
  digitalHumanCount: number
  monthlyRevenue: number
  totalConversations: number
  monthlyCredits: number
  registeredAt: string
  lastActiveAt: string
  source: 'direct' | 'shopify' | 'referral'
}

export interface AdminDigitalHumanView {
  id: string
  name: string
  tenantName: string
  tenantId: string
  runtimeStatus: string
  model: string
  channelCount: number
  todayConversations: number
  todayCredits: number
  createdAt: string
  source: 'created' | 'marketplace'
}

export const mockAdminTenants: AdminTenant[] = [
  {
    id: 'tenant-001',
    name: 'Acme Corp',
    slug: 'acme-corp',
    plan: 'pro',
    status: 'active',
    ownerName: 'Alice Johnson',
    ownerEmail: 'alice@acmecorp.com',
    memberCount: 8,
    digitalHumanCount: 5,
    monthlyRevenue: 29,
    totalConversations: 18420,
    monthlyCredits: 41200,
    registeredAt: '2025-06-15T09:00:00Z',
    lastActiveAt: '2026-04-09T08:42:00Z',
    source: 'direct',
  },
  {
    id: 'tenant-002',
    name: 'TechStart Inc',
    slug: 'techstart-inc',
    plan: 'pro',
    status: 'active',
    ownerName: 'Bob Chen',
    ownerEmail: 'bob@techstart.io',
    memberCount: 5,
    digitalHumanCount: 3,
    monthlyRevenue: 29,
    totalConversations: 9870,
    monthlyCredits: 28500,
    registeredAt: '2025-08-22T14:00:00Z',
    lastActiveAt: '2026-04-09T07:15:00Z',
    source: 'referral',
  },
  {
    id: 'tenant-003',
    name: 'Legal Eagles LLC',
    slug: 'legal-eagles',
    plan: 'enterprise',
    status: 'active',
    ownerName: 'Catherine Davis',
    ownerEmail: 'cdavis@legaleagles.com',
    memberCount: 22,
    digitalHumanCount: 12,
    monthlyRevenue: 199,
    totalConversations: 45200,
    monthlyCredits: 192000,
    registeredAt: '2025-04-10T10:00:00Z',
    lastActiveAt: '2026-04-09T09:30:00Z',
    source: 'direct',
  },
  {
    id: 'tenant-004',
    name: 'Fresh Foods',
    slug: 'fresh-foods',
    plan: 'free',
    status: 'active',
    ownerName: 'Daniel Kim',
    ownerEmail: 'daniel@freshfoods.co',
    memberCount: 2,
    digitalHumanCount: 1,
    monthlyRevenue: 0,
    totalConversations: 1230,
    monthlyCredits: 4800,
    registeredAt: '2026-01-05T11:00:00Z',
    lastActiveAt: '2026-04-08T16:20:00Z',
    source: 'shopify',
  },
  {
    id: 'tenant-005',
    name: 'Quick Support',
    slug: 'quick-support',
    plan: 'pro',
    status: 'overdue',
    ownerName: 'Elena Rodriguez',
    ownerEmail: 'elena@quicksupport.com',
    memberCount: 6,
    digitalHumanCount: 4,
    monthlyRevenue: 29,
    totalConversations: 12300,
    monthlyCredits: 35600,
    registeredAt: '2025-09-18T08:00:00Z',
    lastActiveAt: '2026-04-07T14:00:00Z',
    source: 'direct',
  },
  {
    id: 'tenant-006',
    name: 'Edu Learn',
    slug: 'edu-learn',
    plan: 'pro',
    status: 'active',
    ownerName: 'Frank Miller',
    ownerEmail: 'frank@edulearn.org',
    memberCount: 10,
    digitalHumanCount: 6,
    monthlyRevenue: 29,
    totalConversations: 22100,
    monthlyCredits: 44800,
    registeredAt: '2025-07-01T09:00:00Z',
    lastActiveAt: '2026-04-09T10:15:00Z',
    source: 'referral',
  },
  {
    id: 'tenant-007',
    name: 'Health First',
    slug: 'health-first',
    plan: 'enterprise',
    status: 'active',
    ownerName: 'Grace Park',
    ownerEmail: 'grace@healthfirst.med',
    memberCount: 18,
    digitalHumanCount: 8,
    monthlyRevenue: 299,
    totalConversations: 38900,
    monthlyCredits: 168000,
    registeredAt: '2025-05-20T10:00:00Z',
    lastActiveAt: '2026-04-09T11:00:00Z',
    source: 'direct',
  },
  {
    id: 'tenant-008',
    name: 'Solo Creator',
    slug: 'solo-creator',
    plan: 'free',
    status: 'active',
    ownerName: 'Henry Walsh',
    ownerEmail: 'henry@solocreator.me',
    memberCount: 1,
    digitalHumanCount: 1,
    monthlyRevenue: 0,
    totalConversations: 560,
    monthlyCredits: 2100,
    registeredAt: '2026-02-14T15:00:00Z',
    lastActiveAt: '2026-04-09T06:45:00Z',
    source: 'shopify',
  },
  {
    id: 'tenant-009',
    name: 'Big Corp Ltd',
    slug: 'big-corp',
    plan: 'enterprise',
    status: 'active',
    ownerName: 'Irene Thompson',
    ownerEmail: 'irene@bigcorp.com',
    memberCount: 45,
    digitalHumanCount: 25,
    monthlyRevenue: 499,
    totalConversations: 98700,
    monthlyCredits: 420000,
    registeredAt: '2025-03-01T09:00:00Z',
    lastActiveAt: '2026-04-09T12:00:00Z',
    source: 'direct',
  },
  {
    id: 'tenant-010',
    name: 'StartupXYZ',
    slug: 'startupxyz',
    plan: 'pro',
    status: 'active',
    ownerName: 'Jake Nguyen',
    ownerEmail: 'jake@startupxyz.co',
    memberCount: 4,
    digitalHumanCount: 2,
    monthlyRevenue: 29,
    totalConversations: 4200,
    monthlyCredits: 15600,
    registeredAt: '2025-11-30T10:00:00Z',
    lastActiveAt: '2026-04-09T09:00:00Z',
    source: 'referral',
  },
  {
    id: 'tenant-011',
    name: 'Fashion Hub',
    slug: 'fashion-hub',
    plan: 'free',
    status: 'frozen',
    ownerName: 'Karen Lee',
    ownerEmail: 'karen@fashionhub.style',
    memberCount: 3,
    digitalHumanCount: 1,
    monthlyRevenue: 0,
    totalConversations: 890,
    monthlyCredits: 0,
    registeredAt: '2025-10-12T14:00:00Z',
    lastActiveAt: '2026-02-18T11:30:00Z',
    source: 'shopify',
  },
  {
    id: 'tenant-012',
    name: 'Dev Agency',
    slug: 'dev-agency',
    plan: 'pro',
    status: 'active',
    ownerName: 'Liam O\'Brien',
    ownerEmail: 'liam@devagency.dev',
    memberCount: 12,
    digitalHumanCount: 7,
    monthlyRevenue: 29,
    totalConversations: 16800,
    monthlyCredits: 48200,
    registeredAt: '2025-08-05T09:00:00Z',
    lastActiveAt: '2026-04-09T08:30:00Z',
    source: 'direct',
  },
]

export const mockAdminDigitalHumans: AdminDigitalHumanView[] = [
  // Acme Corp (5)
  { id: 'adh-001', name: 'Marketing Specialist', tenantName: 'Acme Corp', tenantId: 'tenant-001', runtimeStatus: 'running', model: 'Claude Sonnet', channelCount: 2, todayConversations: 45, todayCredits: 2350, createdAt: '2025-07-15T09:00:00Z', source: 'created' },
  { id: 'adh-002', name: 'Customer Support', tenantName: 'Acme Corp', tenantId: 'tenant-001', runtimeStatus: 'running', model: 'Claude Haiku', channelCount: 2, todayConversations: 128, todayCredits: 890, createdAt: '2025-06-20T09:00:00Z', source: 'created' },
  { id: 'adh-003', name: 'DevOps Engineer', tenantName: 'Acme Corp', tenantId: 'tenant-001', runtimeStatus: 'idle', model: 'Claude Sonnet', channelCount: 1, todayConversations: 12, todayCredits: 1520, createdAt: '2025-09-01T09:00:00Z', source: 'marketplace' },
  { id: 'adh-004', name: 'Legal Advisor', tenantName: 'Acme Corp', tenantId: 'tenant-001', runtimeStatus: 'stopped', model: 'GPT-4o', channelCount: 1, todayConversations: 0, todayCredits: 0, createdAt: '2025-10-10T09:00:00Z', source: 'marketplace' },
  { id: 'adh-005', name: 'Personal Assistant', tenantName: 'Acme Corp', tenantId: 'tenant-001', runtimeStatus: 'running', model: 'Claude Haiku', channelCount: 2, todayConversations: 23, todayCredits: 450, createdAt: '2025-08-20T09:00:00Z', source: 'created' },
  // TechStart Inc (3)
  { id: 'adh-006', name: 'Code Reviewer', tenantName: 'TechStart Inc', tenantId: 'tenant-002', runtimeStatus: 'running', model: 'Claude Sonnet', channelCount: 1, todayConversations: 34, todayCredits: 3100, createdAt: '2025-09-05T09:00:00Z', source: 'created' },
  { id: 'adh-007', name: 'QA Tester', tenantName: 'TechStart Inc', tenantId: 'tenant-002', runtimeStatus: 'running', model: 'GPT-4o mini', channelCount: 1, todayConversations: 18, todayCredits: 420, createdAt: '2025-10-01T09:00:00Z', source: 'marketplace' },
  { id: 'adh-008', name: 'Tech Writer', tenantName: 'TechStart Inc', tenantId: 'tenant-002', runtimeStatus: 'idle', model: 'Claude Haiku', channelCount: 2, todayConversations: 8, todayCredits: 210, createdAt: '2025-11-15T09:00:00Z', source: 'created' },
  // Legal Eagles LLC (3 shown of 12)
  { id: 'adh-009', name: 'Contract Analyst', tenantName: 'Legal Eagles LLC', tenantId: 'tenant-003', runtimeStatus: 'running', model: 'GPT-4o', channelCount: 2, todayConversations: 56, todayCredits: 4200, createdAt: '2025-05-15T09:00:00Z', source: 'created' },
  { id: 'adh-010', name: 'Compliance Checker', tenantName: 'Legal Eagles LLC', tenantId: 'tenant-003', runtimeStatus: 'running', model: 'Claude Sonnet', channelCount: 1, todayConversations: 42, todayCredits: 3800, createdAt: '2025-06-01T09:00:00Z', source: 'created' },
  { id: 'adh-011', name: 'Case Researcher', tenantName: 'Legal Eagles LLC', tenantId: 'tenant-003', runtimeStatus: 'idle', model: 'Claude Sonnet', channelCount: 1, todayConversations: 15, todayCredits: 1900, createdAt: '2025-07-20T09:00:00Z', source: 'marketplace' },
  // Fresh Foods (1)
  { id: 'adh-012', name: 'Menu Assistant', tenantName: 'Fresh Foods', tenantId: 'tenant-004', runtimeStatus: 'running', model: 'Claude Haiku', channelCount: 1, todayConversations: 22, todayCredits: 180, createdAt: '2026-01-10T09:00:00Z', source: 'created' },
  // Quick Support (2 shown of 4)
  { id: 'adh-013', name: 'Tier 1 Support', tenantName: 'Quick Support', tenantId: 'tenant-005', runtimeStatus: 'running', model: 'Claude Haiku', channelCount: 3, todayConversations: 95, todayCredits: 720, createdAt: '2025-10-01T09:00:00Z', source: 'created' },
  { id: 'adh-014', name: 'Escalation Handler', tenantName: 'Quick Support', tenantId: 'tenant-005', runtimeStatus: 'error', model: 'Claude Sonnet', channelCount: 1, todayConversations: 0, todayCredits: 0, createdAt: '2025-11-20T09:00:00Z', source: 'marketplace' },
  // Edu Learn (2 shown of 6)
  { id: 'adh-015', name: 'Tutor Bot', tenantName: 'Edu Learn', tenantId: 'tenant-006', runtimeStatus: 'running', model: 'Claude Sonnet', channelCount: 2, todayConversations: 67, todayCredits: 3400, createdAt: '2025-08-01T09:00:00Z', source: 'created' },
  { id: 'adh-016', name: 'Quiz Master', tenantName: 'Edu Learn', tenantId: 'tenant-006', runtimeStatus: 'running', model: 'GPT-4o mini', channelCount: 1, todayConversations: 41, todayCredits: 560, createdAt: '2025-09-15T09:00:00Z', source: 'marketplace' },
  // Health First (2 shown of 8)
  { id: 'adh-017', name: 'Patient Intake', tenantName: 'Health First', tenantId: 'tenant-007', runtimeStatus: 'running', model: 'Claude Sonnet', channelCount: 2, todayConversations: 88, todayCredits: 5200, createdAt: '2025-06-15T09:00:00Z', source: 'created' },
  { id: 'adh-018', name: 'Appointment Scheduler', tenantName: 'Health First', tenantId: 'tenant-007', runtimeStatus: 'running', model: 'Claude Haiku', channelCount: 3, todayConversations: 112, todayCredits: 890, createdAt: '2025-07-01T09:00:00Z', source: 'marketplace' },
  // Big Corp Ltd (1 shown of 25)
  { id: 'adh-019', name: 'HR Assistant', tenantName: 'Big Corp Ltd', tenantId: 'tenant-009', runtimeStatus: 'running', model: 'Claude Sonnet', channelCount: 4, todayConversations: 156, todayCredits: 7800, createdAt: '2025-04-01T09:00:00Z', source: 'created' },
  // Dev Agency (1 shown of 7)
  { id: 'adh-020', name: 'Client Onboarder', tenantName: 'Dev Agency', tenantId: 'tenant-012', runtimeStatus: 'running', model: 'Claude Haiku', channelCount: 2, todayConversations: 29, todayCredits: 340, createdAt: '2025-09-10T09:00:00Z', source: 'marketplace' },
]

export const mockMonthlyRevenue = [
  { month: 'May 2025', mrr: 498 },
  { month: 'Jun 2025', mrr: 527 },
  { month: 'Jul 2025', mrr: 585 },
  { month: 'Aug 2025', mrr: 643 },
  { month: 'Sep 2025', mrr: 701 },
  { month: 'Oct 2025', mrr: 730 },
  { month: 'Nov 2025', mrr: 788 },
  { month: 'Dec 2025', mrr: 846 },
  { month: 'Jan 2026', mrr: 933 },
  { month: 'Feb 2026', mrr: 1020 },
  { month: 'Mar 2026', mrr: 1142 },
  { month: 'Apr 2026', mrr: 1229 },
]

export const mockTenantMembers: Record<string, { id: string; name: string; email: string; role: string }[]> = {
  'tenant-001': [
    { id: 'tm-001', name: 'Alice Johnson', email: 'alice@acmecorp.com', role: 'Owner' },
    { id: 'tm-002', name: 'Tom Baker', email: 'tom@acmecorp.com', role: 'Admin' },
    { id: 'tm-003', name: 'Sara White', email: 'sara@acmecorp.com', role: 'Member' },
  ],
  'tenant-002': [
    { id: 'tm-004', name: 'Bob Chen', email: 'bob@techstart.io', role: 'Owner' },
    { id: 'tm-005', name: 'Maria Garcia', email: 'maria@techstart.io', role: 'Admin' },
  ],
  'tenant-003': [
    { id: 'tm-006', name: 'Catherine Davis', email: 'cdavis@legaleagles.com', role: 'Owner' },
    { id: 'tm-007', name: 'Robert Lee', email: 'rlee@legaleagles.com', role: 'Admin' },
    { id: 'tm-008', name: 'Janet Cruz', email: 'jcruz@legaleagles.com', role: 'Member' },
  ],
}

export const mockTenantPayments: Record<string, { id: string; date: string; amount: number; status: 'paid' | 'pending' | 'failed' }[]> = {
  'tenant-001': [
    { id: 'pay-001', date: '2026-04-01T00:00:00Z', amount: 29, status: 'paid' },
    { id: 'pay-002', date: '2026-03-01T00:00:00Z', amount: 29, status: 'paid' },
    { id: 'pay-003', date: '2026-02-01T00:00:00Z', amount: 29, status: 'paid' },
    { id: 'pay-004', date: '2026-01-01T00:00:00Z', amount: 29, status: 'paid' },
    { id: 'pay-005', date: '2025-12-01T00:00:00Z', amount: 29, status: 'paid' },
  ],
  'tenant-005': [
    { id: 'pay-006', date: '2026-04-01T00:00:00Z', amount: 29, status: 'failed' },
    { id: 'pay-007', date: '2026-03-01T00:00:00Z', amount: 29, status: 'paid' },
    { id: 'pay-008', date: '2026-02-01T00:00:00Z', amount: 29, status: 'paid' },
    { id: 'pay-009', date: '2026-01-01T00:00:00Z', amount: 29, status: 'paid' },
    { id: 'pay-010', date: '2025-12-01T00:00:00Z', amount: 29, status: 'paid' },
  ],
}
