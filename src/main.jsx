import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import RandomCat from './RandomCat'
createRoot(document.getElementById('root')).render(
  <StrictMode>
<RandomCat />
  </StrictMode>,
)
