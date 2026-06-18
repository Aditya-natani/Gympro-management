import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Clear any old sample data from previous builds
try {
  const raw = localStorage.getItem('gympro_data')
  if (raw) {
    const parsed = JSON.parse(raw)
    // If the data contains old sample members (MBR-001 through MBR-005), wipe it
    const hasOldData = parsed?.members?.some(m =>
      ['MBR-001', 'MBR-002', 'MBR-003', 'MBR-004', 'MBR-005'].includes(m.id)
    )
    if (hasOldData) {
      localStorage.removeItem('gympro_data')
    }
  }
} catch {}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
