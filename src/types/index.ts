export type RuntimeStatus = 'running' | 'idle' | 'starting' | 'stopped' | 'error'
export type RiskLevel = 'low' | 'medium' | 'high' | 'critical'
export type PlanTier = 'free' | 'pro' | 'enterprise'
export type ChannelType = 'telegram' | 'slack' | 'discord' | 'whatsapp' | 'wechat' | 'lark' | 'line' | 'email' | 'sms' | 'dingtalk' | 'web'
export type ApprovalStatus = 'pending' | 'approved' | 'rejected' | 'timeout'

export interface DigitalHuman {
  id: string
  name: string
  slug: string
  description: string
  avatarUrl: string
  runtimeStatus: RuntimeStatus
  model: { provider: string; model: string }
  channels: ChannelType[]
  todayConversations: number
  todayCredits: number
  totalConversations: number
  totalMessages: number
  satisfactionScore: number
  avgResponseTime: number
  createdAt: string
  lastActiveAt: string
  persona: {
    role: string
    personality: string[]
    communicationStyle: string
    identity: string
    soul: string
  }
  autonomy: {
    level: 'supervised' | 'autonomous'
    approvalRequiredTools: string[]
    allowedCommands: string[]
  }
  skills: SkillInstall[]
  knowledgeSources: KnowledgeSource[]
  mcpEnabled: boolean
  apiEnabled: boolean
}

export interface SkillInstall {
  skillId: string
  name: string
  version: string
  category: string
  enabled: boolean
}

export interface KnowledgeSource {
  id: string
  name: string
  type: 'file' | 'url' | 'faq'
  status: 'trained' | 'processing' | 'error'
  docCount: number
  updatedAt: string
}

export interface Conversation {
  id: string
  digitalHumanId: string
  digitalHumanName: string
  channelType: ChannelType
  userName: string
  lastMessage: string
  messageCount: number
  status: 'active' | 'ended' | 'human_takeover'
  topic?: string
  sentiment?: 'positive' | 'neutral' | 'negative'
  startedAt: string
  lastMessageAt: string
  messages: Message[]
}

export interface Message {
  id: string
  role: 'user' | 'agent' | 'system'
  content: string
  timestamp: string
  toolCalls?: ToolCall[]
}

export interface ToolCall {
  id: string
  toolName: string
  status: 'success' | 'error' | 'pending'
  input?: string
  output?: string
  duration?: number
}

export interface Approval {
  id: string
  digitalHumanId: string
  digitalHumanName: string
  toolName: string
  toolInput: string
  contextSummary: string
  riskLevel: RiskLevel
  status: ApprovalStatus
  decidedBy?: string
  decisionNote?: string
  timeoutAt: string
  createdAt: string
}

export interface Template {
  id: string
  name: string
  category: string
  description: string
  rating: number
  useCount: number
  skillCount: number
  skills: string[]
}

export interface Skill {
  id: string
  name: string
  version: string
  description: string
  author: string
  category: string
  installCount: number
  icon: string
}

export interface Integration {
  id: string
  name: string
  type: 'channel' | 'third-party'
  description: string
  icon: string
  connected: boolean
  complexity: 'simple' | 'medium' | 'complex'
}

export interface TeamMember {
  id: string
  name: string
  email: string
  role: 'owner' | 'admin' | 'member' | 'viewer'
  avatarUrl: string
  lastActive: string
}

export interface Invoice {
  id: string
  date: string
  amount: number
  plan: string
  status: 'paid' | 'pending' | 'overdue'
}

export interface ActivityItem {
  id: string
  type: 'conversation' | 'approval' | 'system' | 'billing'
  message: string
  digitalHumanName?: string
  timestamp: string
}
