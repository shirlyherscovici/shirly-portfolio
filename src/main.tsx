import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './v2/v2.css'
import App from './v2/App.tsx'
import { startCounting } from './v2/count'

startCounting()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
