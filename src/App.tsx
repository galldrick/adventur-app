import { HashRouter, Route, Routes } from 'react-router-dom'
import { PhoneFrame } from './components/PhoneFrame'
import { ComponentsPage } from './screens/ComponentsPage'
import { NotBuiltYet } from './screens/NotBuiltYet'
import { Placeholder } from './screens/Placeholder'
import { PrototypeMenu } from './screens/PrototypeMenu'
import { PrototypeProvider } from './state/PrototypeProvider'

export function App() {
  return (
    <PrototypeProvider>
      <HashRouter>
        <PhoneFrame>
          <Routes>
            <Route path="/" element={<Placeholder />} />
            <Route path="/components" element={<ComponentsPage />} />
            <Route path="/proto" element={<PrototypeMenu />} />
            <Route path="*" element={<NotBuiltYet />} />
          </Routes>
        </PhoneFrame>
      </HashRouter>
    </PrototypeProvider>
  )
}
