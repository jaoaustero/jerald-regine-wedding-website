import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/playfair-display/index.css'
import '@fontsource-variable/playfair-display/wght-italic.css'
import '@fontsource-variable/inter/index.css'
import '@fontsource-variable/caveat/index.css'
import './index.css'
import App from './App'
import { site } from './content'

document.title = site.meta.title
// The opening envelope always starts from the top of the page.
history.scrollRestoration = 'manual'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
