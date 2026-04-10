import { cn } from '@/lib/utils'
import { timeAgo } from '@/lib/utils'
import { ToolCallCard } from './tool-call-card'
import type { Message } from '@/types'

interface MessageBubbleProps {
  message: Message
}

export function MessageBubble({ message }: MessageBubbleProps) {
  if (message.role === 'system') {
    return (
      <div className="flex flex-col items-center gap-2 px-4">
        <p className="text-xs text-muted-foreground text-center max-w-md">
          {message.content}
        </p>
        {message.toolCalls?.map((tc) => (
          <div key={tc.id} className="w-full max-w-sm">
            <ToolCallCard toolCall={tc} />
          </div>
        ))}
      </div>
    )
  }

  const isUser = message.role === 'user'

  return (
    <div className={cn('flex flex-col gap-1 max-w-[75%]', isUser ? 'self-end items-end' : 'self-start items-start')}>
      <div
        className={cn(
          'px-4 py-2.5 text-sm whitespace-pre-wrap',
          isUser
            ? 'bg-neutral-100 dark:bg-neutral-800 rounded-2xl rounded-br-sm'
            : 'bg-white dark:bg-neutral-900 border rounded-2xl rounded-bl-sm'
        )}
      >
        {message.content}
      </div>

      {message.toolCalls && message.toolCalls.length > 0 && (
        <div className="w-full space-y-1.5 mt-1">
          {message.toolCalls.map((tc) => (
            <ToolCallCard key={tc.id} toolCall={tc} />
          ))}
        </div>
      )}

      <span className="text-[10px] text-muted-foreground px-1">{timeAgo(message.timestamp)}</span>
    </div>
  )
}
