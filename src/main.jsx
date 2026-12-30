import React, { Component } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

class ErrorBoundary extends Component {
  state = { error: '' }

  static getDerivedStateFromError(error) {
    return { error: error?.stack || error?.message || String(error) }
  }

  render() {
    if (this.state.error) {
      return (
        <pre style={{
          background: '#160b12',
          color: '#ff8b9b',
          padding: '20px',
          minHeight: '100vh',
          whiteSpace: 'pre-wrap',
          overflowWrap: 'anywhere'
        }}>
          ERRO NO VOYCER:
          {'\n\n'}
          {this.state.error}
        </pre>
      )
    }

    return this.props.children
  }
}

window.addEventListener('error', event => {
  document.body.dataset.voycerError =
    event.message || 'Erro desconhecido'
})

window.addEventListener('unhandledrejection', event => {
  document.body.dataset.voycerError =
    event.reason?.message || String(event.reason)
})

createRoot(document.getElementById('root')).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
)
