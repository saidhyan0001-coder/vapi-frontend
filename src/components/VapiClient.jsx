import React, { useState, useRef, useEffect } from 'react'
import Vapi from '@vapi-ai/web'
import './VapiClient.css'

const VapiClient = ({ onCallUpdate }) => {
  const [isCallActive, setIsCallActive] = useState(false)
  const [callDuration, setCallDuration] = useState(0)
  const [transcript, setTranscript] = useState('')
  const [error, setError] = useState('')
  const vapiRef = useRef(null)
  const durationIntervalRef = useRef(null)

  const API_KEY = '45f052ca-c7d7-445b-8331-976f8958487c'

  useEffect(() => {
    try {
      vapiRef.current = new Vapi(API_KEY)
      
      // Event listeners
      vapiRef.current.on('call-start', () => {
        setIsCallActive(true)
        setError('')
        setCallDuration(0)
        durationIntervalRef.current = setInterval(() => {
          setCallDuration(prev => prev + 1)
        }, 1000)
      })

      vapiRef.current.on('call-end', () => {
        setIsCallActive(false)
        if (durationIntervalRef.current) {
          clearInterval(durationIntervalRef.current)
        }
        const callData = {
          timestamp: new Date().toISOString(),
          duration: callDuration,
          transcript: transcript
        }
        onCallUpdate(callData)
      })

      vapiRef.current.on('speech-start', () => {
        console.log('Speech detected')
      })

      vapiRef.current.on('speech-end', () => {
        console.log('Speech ended')
      })

      vapiRef.current.on('message', (message) => {
        console.log('Message:', message)
        if (message.transcript) {
          setTranscript(prev => prev + ' ' + message.transcript)
        }
      })

      vapiRef.current.on('error', (err) => {
        setError(`Error: ${err.message || 'An error occurred'}`)
        setIsCallActive(false)
      })

    } catch (err) {
      setError('Failed to initialize Vapi: ' + err.message)
    }

    return () => {
      if (durationIntervalRef.current) {
        clearInterval(durationIntervalRef.current)
      }
    }
  }, [])

  const startCall = async () => {
    try {
      setError('')
      setTranscript('')
      await vapiRef.current.start()
    } catch (err) {
      setError('Failed to start call: ' + err.message)
    }
  }

  const endCall = async () => {
    try {
      await vapiRef.current.stop()
    } catch (err) {
      setError('Failed to end call: ' + err.message)
    }
  }

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="vapi-client">
      <div className="client-card">
        <div className="call-status">
          <div className={`status-indicator ${isCallActive ? 'active' : ''}`}></div>
          <h2>{isCallActive ? 'Call in Progress' : 'Ready to Call'}</h2>
        </div>

        {isCallActive && (
          <div className="call-duration">
            <span className="duration-label">Duration:</span>
            <span className="duration-value">{formatDuration(callDuration)}</span>
          </div>
        )}

        <div className="transcript-section">
          <h3>Live Transcript</h3>
          <div className="transcript-box">
            {transcript || 'Transcript will appear here...'}
          </div>
        </div>

        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}

        <div className="button-group">
          <button
            className={`call-btn ${isCallActive ? 'end' : 'start'}`}
            onClick={isCallActive ? endCall : startCall}
            disabled={error && error.includes('Failed to initialize')}
          >
            {isCallActive ? '📞 End Call' : '📞 Start Call'}
          </button>
        </div>

        <div className="info-box">
          <h4>API Status</h4>
          <p>API Key: <code>{API_KEY.substring(0, 8)}...{API_KEY.substring(API_KEY.length - 4)}</code></p>
          <p>Status: <span className={isCallActive ? 'connected' : 'disconnected'}>{isCallActive ? '🟢 Connected' : '🔴 Disconnected'}</span></p>
        </div>
      </div>
    </div>
  )
}

export default VapiClient
