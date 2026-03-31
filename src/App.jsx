import { useState } from 'react'
import { ChatProvider } from './context/ChatContext'
import { ControlPanel } from './components/ControlPanel'
import { ParticipantManager } from './components/ParticipantManager'
import { ChatContainer } from './components/ChatContainer'
import { VisualCustomizer } from './components/VisualCustomizer'
import './App.css'

function AppContent() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-left">
          <h1>Fake Messenger</h1>
          <p>Simulation Engine v1.0</p>
        </div>
        <div className="header-right">
          <button className="sidebar-toggle" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            {isSidebarOpen ? 'Hide Controls ◀' : 'Show Controls ▶'}
          </button>
        </div>
      </header>

      <main className="app-main">
        <aside className={`sidebar ${isSidebarOpen ? 'open' : 'closed'}`}>
          <div className="sidebar-section">
            <h3>Simulation Controls</h3>
            <ControlPanel />
          </div>
          <div className="sidebar-section">
            <h3>Participants</h3>
            <ParticipantManager />
          </div>
          <div className="sidebar-section">
            <h3>Appearance</h3>
            <VisualCustomizer />
          </div>
        </aside>

        <section className="chat-view">
          <div className="chat-window">
             <ChatContainer />
          </div>
        </section>
      </main>
    </div>
  )
}

function App() {
  return (
    <ChatProvider>
      <AppContent />
    </ChatProvider>
  )
}

export default App
