import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { PhoneFrame } from './components/PhoneFrame'
import { FinalResults } from './screens/after/FinalResults'
import { Gallery } from './screens/after/Gallery'
import { GalleryReminder } from './screens/after/GalleryReminder'
import { ShareResults } from './screens/after/ShareResults'
import { UploadPhotos } from './screens/after/UploadPhotos'
import { ViewPhoto } from './screens/after/ViewPhoto'
import { BookCheck } from './screens/booking/BookCheck'
import { BookDate } from './screens/booking/BookDate'
import { Booked } from './screens/booking/Booked'
import { BookHonour } from './screens/booking/BookHonour'
import { BookPay } from './screens/booking/BookPay'
import { PaymentFailed } from './screens/booking/PaymentFailed'
import { Processing } from './screens/booking/Processing'
import { PromoCode } from './screens/booking/PromoCode'
import { ShareInvite } from './screens/booking/ShareInvite'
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
import { DrawingTeams } from './screens/day/DrawingTeams'
import { HowItWorks } from './screens/day/HowItWorks'
import { QuickCheck } from './screens/day/QuickCheck'
import { Reveal } from './screens/day/Reveal'
import { StartEvent } from './screens/day/StartEvent'
import { Teams } from './screens/day/Teams'
import { CheckEmail } from './screens/first-open/CheckEmail'
import { CreateAccount } from './screens/first-open/CreateAccount'
import { InviteCode } from './screens/first-open/InviteCode'
import { NotificationsPermission } from './screens/first-open/NotificationsPermission'
import { SignIn } from './screens/first-open/SignIn'
import { Welcome } from './screens/first-open/Welcome'
import { EmailUpdates } from './screens/guest/EmailUpdates'
import { GuestPreview } from './screens/guest/GuestPreview'
import { PaySheet } from './screens/guest/PaySheet'
import { WebJoin } from './screens/guest/WebJoin'
import { WebPaid } from './screens/guest/WebPaid'
import { YoureIn } from './screens/guest/YoureIn'
import { Assigned } from './screens/live/Assigned'
import { Camera } from './screens/live/Camera'
import { Challenges } from './screens/live/Challenges'
import { EndEvent } from './screens/live/EndEvent'
import { Handover } from './screens/live/Handover'
import { LateJoin } from './screens/live/LateJoin'
import { LiveGame } from './screens/live/LiveGame'
import { Scoreboard } from './screens/live/Scoreboard'
import { Spectator } from './screens/live/Spectator'
import { Submitted } from './screens/live/Submitted'
import { NotBuiltYet } from './screens/NotBuiltYet'
import { Account } from './screens/profile/Account'
import { EditProfile } from './screens/profile/EditProfile'
import { Help } from './screens/profile/Help'
import { NotificationSettings } from './screens/profile/NotificationSettings'
import { PaymentMethods } from './screens/profile/PaymentMethods'
import { Profile } from './screens/profile/Profile'
import { AddGroup } from './screens/organiser/AddGroup'
import { BookingDetail } from './screens/organiser/BookingDetail'
import { Bookings } from './screens/organiser/Bookings'
import { Deadline } from './screens/organiser/Deadline'
import { GetReady } from './screens/organiser/GetReady'
import { GroupPayments } from './screens/organiser/GroupPayments'
import { GuestOfHonour } from './screens/organiser/GuestOfHonour'
import { Inbox } from './screens/organiser/Inbox'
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

            <Route path="/book/1" element={<BookDate />} />
            <Route path="/book/2" element={<BookHonour />} />
            <Route path="/book/3" element={<BookPay />} />
            <Route path="/book/3/promo" element={<PromoCode />} />
            <Route path="/book/4" element={<BookCheck />} />
            <Route path="/book/processing" element={<Processing />} />
            <Route path="/book/failed" element={<PaymentFailed />} />
            <Route path="/book/done" element={<Booked />} />
            <Route path="/book/done/share" element={<ShareInvite />} />

            <Route path="/bookings" element={<Bookings />} />
            <Route path="/booking/:id" element={<BookingDetail />} />
            <Route path="/booking/:id/payments" element={<GroupPayments />} />
            <Route path="/booking/:id/add-group" element={<AddGroup />} />
            <Route path="/booking/:id/guest-of-honour" element={<GuestOfHonour />} />
            <Route path="/booking/:id/deadline" element={<Deadline />} />
            <Route path="/booking/:id/get-ready" element={<GetReady />} />
            <Route path="/inbox" element={<Inbox />} />

            <Route path="/j/:code" element={<WebJoin />} />
            <Route path="/j/:code/pay" element={<PaySheet web />} />
            <Route path="/j/:code/paid" element={<WebPaid />} />
            <Route path="/join/:code" element={<GuestPreview />} />
            <Route path="/join/:code/pay" element={<PaySheet />} />
            <Route path="/join/:code/done" element={<YoureIn />} />
            <Route path="/join/:code/email" element={<EmailUpdates />} />

            <Route path="/day/start" element={<StartEvent />} />
            <Route path="/day/check" element={<QuickCheck />} />
            <Route path="/day/reveal" element={<Reveal />} />
            <Route path="/day/drawing" element={<DrawingTeams />} />
            <Route path="/day/teams" element={<Teams />} />
            <Route path="/day/how-it-works" element={<HowItWorks />} />

            <Route path="/game" element={<LiveGame />} />
            <Route path="/game/camera" element={<Camera />} />
            <Route path="/game/submitted" element={<Submitted />} />
            <Route path="/game/challenges" element={<Challenges />} />
            <Route path="/game/scores" element={<Scoreboard />} />
            <Route path="/game/late-join" element={<LateJoin />} />
            <Route path="/game/assigned" element={<Assigned />} />
            <Route path="/game/watch" element={<Spectator />} />
            <Route path="/game/handover" element={<Handover />} />
            <Route path="/game/end" element={<EndEvent />} />

            <Route path="/results/:bookingId" element={<FinalResults />} />
            <Route path="/results/:bookingId/share" element={<ShareResults />} />
            <Route path="/gallery/:bookingId" element={<Gallery />} />
            <Route path="/gallery/:bookingId/upload" element={<UploadPhotos />} />
            <Route path="/gallery/:bookingId/reminder" element={<GalleryReminder />} />
            <Route path="/gallery/:bookingId/:photo" element={<ViewPhoto />} />

            <Route path="/profile" element={<Profile />} />
            <Route path="/profile/edit" element={<EditProfile />} />
            <Route path="/profile/payment" element={<PaymentMethods />} />
            <Route path="/profile/notifications" element={<NotificationSettings />} />
            <Route path="/profile/account" element={<Account />} />
            <Route path="/help" element={<Help />} />

            <Route path="/components" element={<ComponentsPage />} />
            <Route path="/proto" element={<PrototypeMenu />} />
            <Route path="*" element={<NotBuiltYet />} />
          </Routes>
        </PhoneFrame>
      </HashRouter>
    </PrototypeProvider>
  )
}
