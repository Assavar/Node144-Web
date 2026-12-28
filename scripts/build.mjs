import { cp } from 'node:fs/promises'
import { build } from 'vite'

// Include the draft only in the migration branch preview.
const preview = process.env.VERCEL_ENV === 'preview' &&
  process.env.VERCEL_GIT_COMMIT_REF === 'feature/astral-migration'

await build({
  define: {
    'import.meta.env.VITE_ASTRAL_PREVIEW': JSON.stringify(preview ? '1' : ''),
  },
})
if (preview) await cp('apps/astral/public', 'dist/astral', { recursive: true })
