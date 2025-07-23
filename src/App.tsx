import { Suspense } from "react";

import { BrowserRouter } from "react-router-dom";

import ActiveDeliveryTracker from "./components/ActiveOrder/ActiveDeliveryTracker";
import Loading from "./components/Loading";
import "./i18n";
import AppRouter from "./router/AppRouter";

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loading />}>
        <ActiveDeliveryTracker />
        <AppRouter />
      </Suspense>
    </BrowserRouter>
  );
}
