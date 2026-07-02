export type Tab = 'chat' | 'upload'

interface TabNavProps {
  active: Tab
  onChange: (tab: Tab) => void
}

export function TabNav({ active, onChange }: TabNavProps) {
  const tabs: { id: Tab; label: string }[] = [
    { id: 'chat', label: '채팅' },
    { id: 'upload', label: '문서 업로드' },
  ]

  return (
    <div className="flex gap-1 border-b border-gray-200 px-4">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
            active === tab.id
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
