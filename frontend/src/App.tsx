import { Suspense } from "react";

import { BrowserRouter } from "react-router-dom";

import Loading from "./components/Loading";
import UserAvatar from "./components/UserAvatar";
import ActiveDeliveryTracker from "./components/active-order/ActiveDeliveryTracker";
import "./i18n";
import AppRouter from "./router/AppRouter";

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
