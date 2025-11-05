import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Підключаємо modern-normalize
import 'modern-normalize/modern-normalize.css';

import './index.css'
import App from '../src/components/App/App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
