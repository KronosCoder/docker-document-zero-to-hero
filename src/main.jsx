import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import '@fontsource/mitr/400.css'
import '@fontsource/mitr/500.css'
import '@fontsource/mitr/600.css'
import '@fontsource/anuphan/400.css'
import '@fontsource/anuphan/500.css'
import '@fontsource/anuphan/600.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'

import './styles/tokens.css'
import './styles/base.css'
import './styles/layout.css'
import './styles/components.css'
import './styles/code.css'
import './styles/diagrams.css'
import './styles/home.css'

import App from './App.jsx'
import { ThemeProvider } from './lib/theme.jsx'
import { ProgressProvider } from './lib/progress.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* basename = base ใน vite.config.js (บน GitHub Pages เว็บอยู่ใต้ /ชื่อ-repo/) */}
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
      <ThemeProvider>
        <ProgressProvider>
          <App />
        </ProgressProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
