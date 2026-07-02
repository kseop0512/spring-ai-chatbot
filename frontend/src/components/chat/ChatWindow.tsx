import { useEffect, useRef } from 'react'
import { useRagChat } from '../../hooks/useRagChat'
import { ChatMessage } from './ChatMessage'
import { ChatInput } from './ChatInput'

export function ChatWindow() {
  const { messages, isLoading, sendMessage } = useRagChat()
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  return (
    <div className="mx-auto flex h-[calc(100vh-56px)] max-w-2xl flex-col">
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.length === 0 && (
          <p className="mt-10 text-center text-sm text-gray-400">
            문서를 업로드한 뒤 질문을 입력해보세요.
          </p>
        )}
        {messages.map((message, i) => (
          <ChatMessage key={i} message={message} />
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="rounded-2xl rounded-bl-sm bg-gray-100 px-4 py-2 text-sm text-gray-400">
              답변 생성 중...
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
      <ChatInput disabled={isLoading} onSend={(query) => sendMessage(query)} />
    </div>
  )
}
