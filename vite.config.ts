import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { CUR } from './src/site'

const attr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Un seul code, quatre sites : le HTML de départ prend le titre et la description du site construit. */
const site = (): Plugin => ({
  name: 'orion-site',
  transformIndexHtml(html) {
    return html
      .replace(/<title>[^<]*<\/title>/, `<title>${attr(CUR.title)}</title>`)
      .replace(/(name="description"\s+content=")[^"]*"/, `$1${attr(CUR.description)}"`)
  },
})

export default defineConfig({
  plugins: [react(), site()],
  // une valeur fixe au build : le code des autres sites disparaît du site construit
  define: { 'import.meta.env.VITE_SITE': JSON.stringify(CUR.id) },
})
