import { DragonflyCursor } from './components/molecules/DragonflyCursor'
import { PlaythingsProvider } from './context/Playthings'
import { HomePage } from './pages/HomePage'

/**
 * The app's root: shared state around the single page, and the dragonfly that stands in for the mouse cursor.
 */
export default function App() {
	return (
		<PlaythingsProvider>
			<HomePage />
			<DragonflyCursor />
		</PlaythingsProvider>
	)
}
