import { BrowserRouter } from "react-router-dom";
import { Suspense } from 'react'

import ActiveDeliveryTracker from "./components/active-order/ActiveDeliveryTracker";
import Loading from "./components/Loading";
import "./i18n";
import AppRouter from "./router/AppRouter";
import UserAvatar from './components/UserAvatar';


export default function App() {
  return (
    <BrowserRouter>
      <UserAvatar />
      <Suspense fallback={<Loading />}>
        <ActiveDeliveryTracker />
        <AppRouter />
      </Suspense>
    </BrowserRouter>
  );
}
