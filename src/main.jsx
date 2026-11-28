import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import '@fontsource-variable/inter'
import './assets/fonts/fonts.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/panels.css'
import { ThemeProvider } from '@/context/ThemeContext'
import { LocaleProvider } from '@/context/LocaleContext'
import App from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <LocaleProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
        {/* Privacy-friendly visitor stats (no cookies); only reports on the deployed site. */}
        <Analytics />
      </LocaleProvider>
    </ThemeProvider>
  </StrictMode>,
)
