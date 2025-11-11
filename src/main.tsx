import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import NavBar from './componentes/Navbar.tsx'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NavBar/>
    <App />
  </StrictMode>,
)
