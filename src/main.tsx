import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { ToastContainer } from 'react-toastify'
import { AppRouter } from './app/router/routes.tsx'
import { theme } from './styles/theme.ts'
import { ThemeProvider } from 'styled-components'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <AppRouter />
      <ToastContainer />
    </ThemeProvider>
  </StrictMode>,
)
