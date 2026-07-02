import { useState } from 'react'
import { TabNav, type Tab } from './components/layout/TabNav'
import { ChatWindow } from './components/chat/ChatWindow'
import { DocumentUploader } from './components/upload/DocumentUploader'

function App() {
  const [tab, setTab] = useState<Tab>('chat')

  return (
    <div className="min-h-screen bg-white">
      <TabNav active={tab} onChange={setTab} />
      {tab === 'chat' ? <ChatWindow /> : <DocumentUploader />}
    </div>
  )
}

export default App
