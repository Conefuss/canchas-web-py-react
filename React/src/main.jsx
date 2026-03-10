import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router } from 'react-router-dom'; 
import AppRouter from './routes/AppRouter.jsx'
import './index.css'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router> <AppRouter /> </Router>

  </StrictMode>
)
