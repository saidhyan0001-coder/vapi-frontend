import React from 'react'
import './CallHistory.css'

const CallHistory = ({ calls }) => {
  const formatDate = (isoString) => {
    return new Date(isoString).toLocaleString()
  }

  const formatDuration = (seconds) => {
    if (seconds < 60) return `${seconds}s`
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}m ${secs}s`
  }

  return (
    <div className="call-history">
      <div className="history-card">
        <h2>Call History</h2>
        
        {calls.length === 0 ? (
          <div className="empty-state">
            <p>📞 No calls yet. Start a call to see history here.</p>
          </div>
        ) : (
          <div className="call-list">
            {calls.map((call, index) => (
              <div key={index} className="call-item">
                <div className="call-meta">
                  <div className="call-time">
                    <span className="icon">🕐</span>
                    <span className="date">{formatDate(call.timestamp)}</span>
                  </div>
                  <div className="call-duration">
                    <span className="icon">⏱️</span>
                    <span className="duration">{formatDuration(call.duration)}</span>
                  </div>
                </div>
                
                {call.transcript && (
                  <div className="call-transcript">
                    <p className="label">Transcript:</p>
                    <p className="text">{call.transcript}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default CallHistory
