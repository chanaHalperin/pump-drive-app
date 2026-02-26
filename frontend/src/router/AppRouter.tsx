import { lazy } from "react";

import { Route, Routes } from "react-router-dom";

import TransportsList from "../components/Transport/TransportsList";
import order from "../config/TransportConfig";
import LoginScreen from "../screens/login-screen/LoginScreen";

const ArchiveTransports = lazy(
    () => import("../components/Transport/ArchiveTransports"),
);
const Transport = lazy(() => import("../components/Transport/Transport"));
const UpdateTransportPage = lazy(
    () => import("../components/Transport/UpdateTransportPage"),
);
const MapTracking = lazy(
    () => import("../components/map-tracking/MapTracking"),
);
const DocDisplayer = lazy(() => import("../components/DocDisplayer"));
const PrivacyPolicy = lazy(
    () => import("../components/privacy-policy/PrivacyPolicy"),
);
const StatusSelection = lazy(
    () => import("../components/status-selection/StatusSelection"),
);

export default function AppRouter() {
    return (
        <Routes>
            <Route path="/" element={<LoginScreen />} />
            <Route
                path="/status-selection"
                element={<StatusSelection onClose={() => { } } transportId={""} />}
            />
            <Route path="/login" element={<LoginScreen />} />
            <Route path="/transports-list" element={<TransportsList />} />
            <Route path="/archive-transports" element={<ArchiveTransports />} />
            <Route
                path="/transport/:id"
                element={<Transport order={order} />}
            />
            <Route
                path="/update-transport/:id"
                element={<UpdateTransportPage />}
            />
            <Route path="/map-tracking" element={<MapTracking />} />
            <Route path="/doc-displayer" element={<DocDisplayer />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        </Routes>
    );
}
