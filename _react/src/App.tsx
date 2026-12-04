import type { FC } from 'react'
import ScreenmateOne from './pages/ScreenmateOne'
import ScreenmateDash from './pages/ScreenmateDash'
import Powermate from './pages/Powermate'
import Installers from './pages/Installers'
import Partners from './pages/Partners'
import Contacts from './pages/Contacts'
import Manuals from './pages/Manuals'

const routesMap: Record<string, FC> = {
  '/screenmate': ScreenmateOne,
  '/dash': ScreenmateDash,
  '/pro': Powermate,

  '/installers': Installers,
  '/partners': Partners,
  '/contacts': Contacts,

  '/one-manuals': Manuals,
  '/manuals': Manuals,
  '/pro-manuals': Manuals,
}

function App() {
  const path = typeof window !== 'undefined' ? window.location.pathname : null

  const Page = path ? routesMap[path] : null

  return Page ? <Page /> : <></>
}

export default App
