import { PlaythingsProvider } from './context/Playthings'
import { HomePage } from './pages/HomePage'

/**
 * The app's root: shared state around the single page.
 */
export default function App() {
  return (
    <PlaythingsProvider>
      <HomePage />
    </PlaythingsProvider>
  )
}
