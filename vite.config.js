import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react({
            babel: {
                plugins: [
                    ['babel-plugin-react-compiler'],
                ],
            },
        }),
        tailwindcss(),
    ],
    // Dev server proxy: forward /api requests to the Express backend running on port 8080
    server: {
        proxy: {
            '/api': 'http://localhost:8080',
        },
    },
})