import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import App from './App.jsx'
import ProjectsProvider from './components/projects.jsx'

createRoot(document.getElementById('root')).render(
  <ProjectsProvider>
    <StrictMode>
      <App />
    </StrictMode>
  </ProjectsProvider>
)
