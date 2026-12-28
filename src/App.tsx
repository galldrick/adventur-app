import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { PhoneFrame } from './components/PhoneFrame'
import { Experience } from './screens/browse/Experience'
import { Explore } from './screens/browse/Explore'
import { Filters } from './screens/browse/Filters'
import { MatchBudget, MatchKinds, MatchSize } from './screens/browse/Match'
import { MatchResult } from './screens/browse/MatchResult'
import { NoResults } from './screens/browse/NoResults'
import { Results } from './screens/browse/Results'
import { Reviews } from './screens/browse/Reviews'
import { Saved } from './screens/browse/Saved'
import { Search } from './screens/browse/Search'
import { ComponentsPage } from './screens/ComponentsPage'
import { CheckEmail } from './screens/first-open/CheckEmail'
import { CreateAccount } from './screens/first-open/CreateAccount'
import { InviteCode } from './screens/first-open/InviteCode'
import { NotificationsPermission } from './screens/first-open/NotificationsPermission'
import { SignIn } from './screens/first-open/SignIn'
import { Welcome } from './screens/first-open/Welcome'
import { NotBuiltYet } from './screens/NotBuiltYet'
import { PrototypeMenu } from './screens/PrototypeMenu'
import { PrototypeProvider } from './state/PrototypeProvider'

export function App() {
  return (
    <PrototypeProvider>
      <HashRouter>
        <PhoneFrame>
          <Routes>
            <Route path="/" element={<Navigate to="/welcome" replace />} />
            <Route path="/welcome" element={<Welcome />} />
            <Route path="/sign-in" element={<SignIn />} />
            <Route path="/create-account" element={<CreateAccount />} />
            <Route path="/check-email" element={<CheckEmail />} />
            <Route path="/notifications-permission" element={<NotificationsPermission />} />
            <Route path="/invite" element={<InviteCode />} />

            <Route path="/explore" element={<Explore />} />
            <Route path="/explore/filters" element={<Filters />} />
            <Route path="/search" element={<Search />} />
            <Route path="/results" element={<Results />} />
            <Route path="/results/none" element={<NoResults />} />
            <Route path="/saved" element={<Saved />} />
            <Route path="/match/1" element={<MatchSize />} />
            <Route path="/match/2" element={<MatchBudget />} />
            <Route path="/match/3" element={<MatchKinds />} />
            <Route path="/match/result" element={<MatchResult />} />
            <Route path="/experience/:id" element={<Experience />} />
            <Route path="/experience/:id/reviews" element={<Reviews />} />

            <Route path="/components" element={<ComponentsPage />} />
            <Route path="/proto" element={<PrototypeMenu />} />
            <Route path="*" element={<NotBuiltYet />} />
          </Routes>
        </PhoneFrame>
      </HashRouter>
    </PrototypeProvider>
  )
}
