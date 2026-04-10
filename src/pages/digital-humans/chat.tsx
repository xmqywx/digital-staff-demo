import { useParams } from 'react-router-dom'
import { ChatInterface } from '@/components/chat/chat-interface'

export default function DigitalHumanChatPage() {
  const { digitalHumanId } = useParams<{ digitalHumanId: string }>()

  if (!digitalHumanId) return null

  return <ChatInterface digitalHumanId={digitalHumanId} />
}
