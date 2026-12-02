import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import RoseRain from "./components/RoseRain";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <RoseRain />
  </StrictMode>,
)
