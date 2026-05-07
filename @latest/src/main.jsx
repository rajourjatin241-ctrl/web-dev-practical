import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Q1 from './components/q1.jsx'
import Q2 from './components/q2.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div>
      <App />
      <Q1 />
      <Q2 />
    </div>
  </StrictMode>,
)
