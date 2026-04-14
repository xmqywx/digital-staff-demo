import type { RuntimeStatus, RiskLevel, ChannelType } from '@/types'

export const STATUS_CONFIG: Record<RuntimeStatus, { label: string; color: string; dotClass: string }> = {
  running:  { label: 'Running',  color: 'text-green-600',   dotClass: 'bg-green-500' },
  idle:     { label: 'Idle',     color: 'text-amber-600',   dotClass: 'bg-amber-500' },
  starting: { label: 'Starting', color: 'text-blue-600',    dotClass: 'bg-blue-500 animate-pulse' },
  stopped:  { label: 'Stopped',  color: 'text-neutral-500', dotClass: 'bg-neutral-400' },
  error:    { label: 'Error',    color: 'text-red-600',     dotClass: 'bg-red-500' },
}

export const RISK_CONFIG: Record<RiskLevel, { label: string; borderClass: string }> = {
  critical: { label: 'Critical', borderClass: 'border-l-4 border-l-red-500' },
  high:     { label: 'High',     borderClass: 'border-l-4 border-l-orange-500' },
  medium:   { label: 'Medium',   borderClass: 'border-l-4 border-l-amber-500' },
  low:      { label: 'Low',      borderClass: 'border-l-4 border-l-green-500' },
}

export const CHANNEL_CONFIG: Record<ChannelType, { label: string; icon: string }> = {
  telegram:  { label: 'Telegram',  icon: 'Send' },
  slack:     { label: 'Slack',     icon: 'Hash' },
  discord:   { label: 'Discord',   icon: 'Gamepad2' },
  whatsapp:  { label: 'WhatsApp',  icon: 'Phone' },
  wechat:    { label: 'WeChat',    icon: 'MessageCircle' },
  lark:      { label: 'Lark',      icon: 'Bird' },
  line:      { label: 'LINE',      icon: 'MessageSquare' },
  email:     { label: 'Email',     icon: 'Mail' },
  sms:       { label: 'SMS',       icon: 'Smartphone' },
  dingtalk:  { label: 'DingTalk',  icon: 'Bell' },
  web:       { label: 'Web Chat',  icon: 'Globe' },
}

export const MVP_CHANNELS: ChannelType[] = ['telegram', 'whatsapp']
export const DEFERRED_MVP_CHANNELS: ChannelType[] = ['wechat']

export const CHANNEL_DELIVERY_STATUS: Partial<Record<ChannelType, {
  status: 'ready' | 'evaluation'
  setupLabel: string
  note: string
}>> = {
  telegram: {
    status: 'ready',
    setupLabel: 'Telegram bot token',
    note: 'Fastest path for MVP. A single bot token is enough to complete setup.',
  },
  whatsapp: {
    status: 'ready',
    setupLabel: 'Meta business credentials',
    note: 'Supported in MVP after the workspace owner finishes the guided bind flow.',
  },
  wechat: {
    status: 'evaluation',
    setupLabel: 'WeChat enterprise credentials',
    note: 'Still being evaluated because the setup flow may be too complex for the first release.',
  },
}

export const MODEL_PROVIDERS = [
  { value: 'anthropic', label: 'Anthropic', models: ['Claude Opus', 'Claude Sonnet', 'Claude Haiku'] },
  { value: 'openai', label: 'OpenAI', models: ['GPT-4o', 'GPT-4o mini', 'o3'] },
  { value: 'openrouter', label: 'OpenRouter', models: ['Auto', 'Custom'] },
  { value: 'ollama', label: 'Ollama (Local)', models: ['Llama 3', 'Mistral', 'Gemma'] },
  { value: 'gemini', label: 'Google Gemini', models: ['Gemini Pro', 'Gemini Flash'] },
]

export const PERSONALITY_TAGS = [
  'Friendly', 'Professional', 'Casual', 'Formal',
  'Humorous', 'Empathetic', 'Direct', 'Patient',
  'Technical', 'Creative',
]
