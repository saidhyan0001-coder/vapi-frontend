import React, { useState, useEffect } from 'react'
import VapiClient from './components/VapiClient'
import CallHistory from './components/CallHistory'
import './App.css'

const App = () => {
  const [activeTab, setActiveTab] = useState('client')
  const [callHistory, setCallHistory] = useState([])

  const handleCallUpdate = (call) => {
    setCallHistory(prev => [call, ...prev])
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🎙️ Vapi Voice Frontend</h1>
        <p className="subtitle">AI-Powered Voice Interactions</p>
      </header>

      <nav className="app-nav">
        <button 
          className={`nav-btn ${activeTab === 'client' ? 'active' : ''}`}
          onClick={() => setActiveTab('client')}
        >
          Voice Client
        </button>
        <button 
          className={`nav-btn ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          Call History
        </button>
      </nav>

      <main className="app-content">
        {activeTab === 'client' && (
          <VapiClient onCallUpdate={handleCallUpdate} />
        )}
        {activeTab === 'history' && (
          <CallHistory calls={callHistory} />
        )}
      </main>

      <footer className="app-footer">
        <p>© 2026 Vapi Frontend | Powered by Voice AI</p>
      </footer>
    </div>
  )
}

export default App
