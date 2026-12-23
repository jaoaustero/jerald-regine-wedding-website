import { DragonflyCursor } from './components/molecules/DragonflyCursor'
import { MusicButton } from './components/molecules/MusicButton'
import { TouchDragonfly } from './components/molecules/TouchDragonfly'
import { site } from './content'
import { FlowerbedProvider } from './context/Flowerbed'
import { GuestLookupProvider } from './context/GuestLookup'
import { PlaythingsProvider } from './context/Playthings'
import { HomePage } from './pages/HomePage'

/**
 * The app's root: shared state around the single page, the music that plays behind it, and the
 * dragonfly, which stands in for the mouse cursor or, on touch screens, flies from heading to heading.
 */
export default function App() {
	return (
		<PlaythingsProvider>
			{site.music.src && <MusicButton {...site.music} />}
			<FlowerbedProvider>
				<GuestLookupProvider>
					<HomePage />
				</GuestLookupProvider>
				<DragonflyCursor />
				<TouchDragonfly />
			</FlowerbedProvider>
		</PlaythingsProvider>
	)
}
