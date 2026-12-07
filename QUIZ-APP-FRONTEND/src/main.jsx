import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { BrowserRouter } from 'react-router-dom'

import { AuthProvider } from './context/index.js'

import { QuizProvider } from './context/index.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <QuizProvider>
           <App />
        </QuizProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
