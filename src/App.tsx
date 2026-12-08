import { RouterProvider } from '@tanstack/react-router'
import LanguageProvider from './i18n/LanguageProvider.tsx'
import { router } from './router.ts'

export default function App() {
  return (
    <LanguageProvider>
      <RouterProvider router={router} />
    </LanguageProvider>
  )
}
