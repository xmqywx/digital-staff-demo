import { useState, useEffect, useRef, useCallback } from 'react'
import { ArrowUp, Paperclip } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { TypingIndicator } from './typing-indicator'
import { StreamingMessage } from './streaming-message'
import { useDigitalHumansStore } from '@/stores/digital-humans'
import type { Message } from '@/types'

const MOCK_RESPONSE =
  "That's a great question! Let me look into that for you. Based on the latest data and trends I've analyzed, there are several key developments worth noting. The shift toward personalized AI-driven experiences continues to accelerate, with more businesses adopting conversational interfaces for customer engagement. Would you like me to dive deeper into any specific area?"

function makeId() {
  return Math.random().toString(36).slice(2)
}

function now() {
  return new Date().toISOString()
}

interface ChatInterfaceProps {
  digitalHumanId: string
}

export function ChatInterface({ digitalHumanId }: ChatInterfaceProps) {
  const getById = useDigitalHumansStore((s) => s.getById)
  const dh = getById(digitalHumanId)

  const agentName = dh?.name ?? 'Agent'
  const agentRole = dh?.persona?.role ?? 'Digital Assistant'
  const agentInitial = agentName.charAt(0).toUpperCase()

  const initialMessages: Message[] = [
    {
      id: makeId(),
      role: 'agent',
      content: `Hello! I'm ${agentName}, your ${agentRole}. How can I help you today?`,
      timestamp: new Date(Date.now() - 120000).toISOString(),
    },
    {
      id: makeId(),
      role: 'user',
      content: 'Can you tell me about the latest marketing trends?',
      timestamp: new Date(Date.now() - 60000).toISOString(),
    },
    {
      id: makeId(),
      role: 'agent',
      content:
        'Based on my research, here are the top marketing trends for 2026: personalized AI-driven experiences, conversational commerce, short-form video dominance, and privacy-first data strategies are leading the way.',
      timestamp: new Date(Date.now() - 30000).toISOString(),
    },
  ]

  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isStreaming, setIsStreaming] = useState(false)
  const [pendingStreamText, setPendingStreamText] = useState('')

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping, isStreaming])

  const handleStreamComplete = useCallback(() => {
    setMessages((prev) => [
      ...prev,
      {
        id: makeId(),
        role: 'agent',
        content: MOCK_RESPONSE,
        timestamp: now(),
      },
    ])
    setIsStreaming(false)
    setPendingStreamText('')
  }, [])

  const handleSend = () => {
    const text = input.trim()
    if (!text || isTyping || isStreaming) return

    setMessages((prev) => [
      ...prev,
      {
        id: makeId(),
        role: 'user',
        content: text,
        timestamp: now(),
      },
    ])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      setIsTyping(false)
      setPendingStreamText(MOCK_RESPONSE)
      setIsStreaming(true)
    }, 1500)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="h-full flex flex-col">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => {
          if (msg.role === 'user') {
            return (
              <div key={msg.id} className="flex justify-end">
                <div className="max-w-[70%] ml-auto rounded-2xl rounded-br-sm bg-neutral-100 px-4 py-3 text-sm">
                  <p>{msg.content}</p>
                </div>
              </div>
            )
          }

          return (
            <div key={msg.id} className="flex items-end gap-2">
              <div className="flex-shrink-0 size-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-semibold">
                {agentInitial}
              </div>
              <div className="max-w-[70%] rounded-2xl rounded-bl-sm border bg-white px-4 py-3 text-sm">
                <p>{msg.content}</p>
              </div>
            </div>
          )
        })}

        {isTyping && (
          <div className="flex items-end gap-2">
            <div className="flex-shrink-0 size-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-semibold">
              {agentInitial}
            </div>
            <div className="rounded-2xl rounded-bl-sm border bg-white">
              <TypingIndicator />
            </div>
          </div>
        )}

        {isStreaming && pendingStreamText && (
          <div className="flex items-end gap-2">
            <div className="flex-shrink-0 size-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-semibold">
              {agentInitial}
            </div>
            <StreamingMessage text={pendingStreamText} onComplete={handleStreamComplete} />
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input bar */}
      <div className="border-t p-4 flex gap-2 items-center">
        <Button variant="ghost" size="icon" type="button" aria-label="Attach file">
          <Paperclip className="size-4" />
        </Button>
        <Input
          ref={inputRef}
          className="flex-1"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isTyping || isStreaming}
        />
        <Button
          variant="default"
          size="icon"
          type="button"
          aria-label="Send message"
          disabled={!input.trim() || isTyping || isStreaming}
          onClick={handleSend}
        >
          <ArrowUp className="size-4" />
        </Button>
      </div>
    </div>
  )
}
