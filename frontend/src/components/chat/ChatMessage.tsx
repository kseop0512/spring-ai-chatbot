import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { ChevronDown, ChevronUp } from 'lucide-react'
import type { ChatMessage as ChatMessageType } from '../../hooks/useRagChat'

export function ChatMessage({ message }: { message: ChatMessageType }) {
  const [showSources, setShowSources] = useState(false)

  if (message.role === 'user') {
    return (
      <div className="flex justify-end">
        <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-blue-600 px-4 py-2 text-sm text-white">
          {message.content}
        </div>
      </div>
    )
  }

  if (message.role === 'error') {
    return (
      <div className="flex justify-start">
        <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-red-50 px-4 py-2 text-sm text-red-700">
          {message.content}
        </div>
      </div>
    )
  }

  const sources = message.relevantDocuments ?? []

  return (
    <div className="flex flex-col items-start gap-1">
      <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-gray-100 px-4 py-2 text-sm text-gray-800">
        <ReactMarkdown>{message.content}</ReactMarkdown>
      </div>
      {sources.length > 0 && (
        <div className="max-w-[80%] text-xs text-gray-500">
          <button
            onClick={() => setShowSources((v) => !v)}
            className="flex items-center gap-1 hover:text-gray-700"
          >
            출처 {sources.length}건 {showSources ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </button>
          {showSources && (
            <ul className="mt-1 space-y-1 rounded-md bg-gray-50 p-2">
              {sources.map((doc) => (
                <li key={doc.id} className="border-b border-gray-200 pb-1 last:border-0">
                  <span className="font-mono text-[11px] text-gray-400">{doc.id}</span>
                  <p className="whitespace-pre-wrap">{doc.content}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
