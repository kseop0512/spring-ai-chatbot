import { useState } from 'react'
import { queryRag } from '../api/rag'
import type { DocumentResponseDto } from '../types/api'

export interface ChatMessage {
  role: 'user' | 'assistant' | 'error'
  content: string
  relevantDocuments?: DocumentResponseDto[]
}

export function useRagChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)

  async function sendMessage(query: string, bucketIds?: string[]) {
    setMessages((prev) => [...prev, { role: 'user', content: query }])
    setIsLoading(true)

    const res = await queryRag(query, bucketIds)

    if (res.success && res.data) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: res.data!.answer,
          relevantDocuments: res.data!.relevantDocuments,
        },
      ])
    } else {
      setMessages((prev) => [
        ...prev,
        { role: 'error', content: res.error ?? '질의 처리 중 오류가 발생했습니다.' },
      ])
    }

    setIsLoading(false)
  }

  return { messages, isLoading, sendMessage }
}
