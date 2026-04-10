import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/globals.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className="p-8">
      <h1 className="text-2xl font-semibold">Digital Staff Solution</h1>
      <p className="text-muted-foreground mt-2">Project scaffolded successfully.</p>
    </div>
  </StrictMode>
)
