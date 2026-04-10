import {
  Send,
  Hash,
  Gamepad2,
  Phone,
  MessageCircle,
  Bird,
  MessageSquare,
  Mail,
  Smartphone,
  Bell,
  Globe,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ChannelType } from '@/types'

const iconMap: Record<ChannelType, LucideIcon> = {
  telegram: Send,
  slack: Hash,
  discord: Gamepad2,
  whatsapp: Phone,
  wechat: MessageCircle,
  lark: Bird,
  line: MessageSquare,
  email: Mail,
  sms: Smartphone,
  dingtalk: Bell,
  web: Globe,
}

interface ChannelIconProps {
  channel: ChannelType
  size?: number
}

export function ChannelIcon({ channel, size = 16 }: ChannelIconProps) {
  const Icon = iconMap[channel]
  return <Icon style={{ width: size, height: size }} />
}
