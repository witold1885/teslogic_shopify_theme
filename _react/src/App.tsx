import type { FC } from 'react'
import ScreenmateOne from './pages/ScreenmateOne'
import ScreenmateDash from './pages/ScreenmateDash'
import Powermate from './pages/Powermate'
import Installers from './pages/Installers'
import Partners from './pages/Partners'
import Contacts from './pages/Contacts'
import Manuals from './pages/Manuals'
import Faq from './pages/Faq'

const routesMap: Record<string, FC> = {
  '/screenmate': ScreenmateOne,
  '/dash': ScreenmateDash,
  '/pro': Powermate,

  '/installers': Installers,
  '/partners': Partners,
  '/contacts': Contacts,

  '/manuals': Manuals,
  '/pro-manuals': Manuals,
  '/one-manuals': Manuals,

  '/faq': Faq,
  '/pro-faq': Faq,
  '/screenmate-faq': Faq,
}

function App() {
  const path = typeof window !== 'undefined' ? window.location.pathname : null

  const Page = path ? routesMap[path] : null

  return Page ? <Page /> : <></>
}

export default App
