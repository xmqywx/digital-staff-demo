import { create } from 'zustand'
import type { Conversation, Message } from '@/types'
import { mockConversations } from '@/data/conversations'

interface ConversationsState {
  conversations: Conversation[]
  selectedId: string | null
  select: (id: string) => void
  addMessage: (conversationId: string, message: Message) => void
}

export const useConversationsStore = create<ConversationsState>((set) => ({
  conversations: mockConversations,
  selectedId: null,
  select: (id: string) => set({ selectedId: id }),
  addMessage: (conversationId: string, message: Message) =>
    set((state) => ({
      conversations: state.conversations.map((conv) =>
        conv.id === conversationId
          ? { ...conv, messages: [...conv.messages, message] }
          : conv
      ),
    })),
}))
