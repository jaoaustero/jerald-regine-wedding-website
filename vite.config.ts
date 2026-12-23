import { createServer, defineConfig, type Plugin, type ViteDevServer } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Makes wedding.ics, the file behind "Add to my calendar", from the texts in src/content.
 */
function calendarFile(): Plugin {
	/** Writes the file with the texts as they are now. */
	const write = async (server: ViteDevServer) => (await server.ssrLoadModule('/src/lib/calendar.ts')).calendarFile() as string
	return {
		name: 'calendar-file',
		configureServer(server) {
			server.middlewares.use('/wedding.ics', async (_request, response) => {
				response.setHeader('Content-Type', 'text/calendar; charset=utf-8')
				response.end(await write(server))
			})
		},
		async generateBundle() {
			const server = await createServer({
				configFile: false,
				logLevel: 'error',
				optimizeDeps: { noDiscovery: true },
				server: { middlewareMode: true, ws: false },
			})
			this.emitFile({ type: 'asset', fileName: 'wedding.ics', source: await write(server) })
			await server.close()
		},
	}
}

export default defineConfig({
	plugins: [react(), tailwindcss(), calendarFile()],
})
