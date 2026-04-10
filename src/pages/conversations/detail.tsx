import { useState, useRef, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { SendHorizontal, Paperclip } from 'lucide-react'
import { useConversationsStore } from '@/stores/conversations'
import { CHANNEL_CONFIG } from '@/lib/constants'
import { PageTransition } from '@/components/shared/page-transition'
import { MessageBubble } from '@/components/conversations/message-bubble'
import { UserProfilePanel } from '@/components/conversations/user-profile-panel'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from '@/components/ui/breadcrumb'

export default function ConversationDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { conversations, addMessage } = useConversationsStore()
  const conversation = conversations.find((c) => c.id === id)

  const [inputValue, setInputValue] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)

  // Scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [conversation?.messages.length])

  if (!conversation) {
    return (
      <PageTransition>
        <div className="flex flex-col items-center justify-center py-24 text-center text-muted-foreground">
          <p className="text-lg font-medium">Conversation not found</p>
          <p className="mt-1 text-sm">The conversation you are looking for does not exist.</p>
          <Link to="/conversations" className="mt-4 text-sm text-primary hover:underline">
            Back to conversations
          </Link>
        </div>
      </PageTransition>
    )
  }

  const channelLabel = CHANNEL_CONFIG[conversation.channelType]?.label ?? conversation.channelType

  const handleSend = () => {
    const text = inputValue.trim()
    if (!text) return

    addMessage(conversation.id, {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toISOString(),
    })
    setInputValue('')

    // Mock agent response after 1s
    setTimeout(() => {
      addMessage(conversation.id, {
        id: `msg-${Date.now()}-agent`,
        role: 'agent',
        content: 'Thank you for your message. Let me look into that for you.',
        timestamp: new Date().toISOString(),
      })
    }, 1000)
  }

  return (
    <PageTransition>
      <div className="flex h-[calc(100vh-6rem)] flex-col">
        {/* Breadcrumb */}
        <div className="mb-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link to="/conversations" />}>
                  Conversations
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>
                  {conversation.digitalHumanName} - {conversation.userName} ({channelLabel})
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* Main content: messages + sidebar */}
        <div className="flex flex-1 overflow-hidden rounded-lg border">
          {/* Left: message timeline */}
          <div className="flex flex-1 flex-col">
            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex flex-1 flex-col gap-4 overflow-y-auto p-4"
            >
              {conversation.messages.map((msg) => (
                <MessageBubble key={msg.id} message={msg} />
              ))}
            </div>

            {/* Input bar */}
            <div className="border-t p-3 flex items-center gap-2">
              <Button variant="ghost" size="icon" aria-label="Attach file">
                <Paperclip className="size-4" />
              </Button>
              <Input
                className="flex-1"
                placeholder="Type a message..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    handleSend()
                  }
                }}
              />
              <Button size="icon" onClick={handleSend} aria-label="Send message">
                <SendHorizontal className="size-4" />
              </Button>
            </div>
          </div>

          {/* Right: user profile panel */}
          <UserProfilePanel conversation={conversation} />
        </div>
      </div>
    </PageTransition>
  )
}
