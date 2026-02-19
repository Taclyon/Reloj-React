import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Reloj from './Reloj.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Reloj />
  </StrictMode>,
)
