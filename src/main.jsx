import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { AnimationProvider } from './context/AnimationContext.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { SiteContentProvider } from './context/SiteContentContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <AnimationProvider>
          <SiteContentProvider>
            <App />
          </SiteContentProvider>
        </AnimationProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
