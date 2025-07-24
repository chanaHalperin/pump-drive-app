import { lazy } from "react";

import { Route, Routes } from "react-router-dom";

import NavigationTester from "../components/NavigationTester";
import TransportsList from "../components/transport/TransportsList";
import order from "../config/TransportConfig";
import LoginScreen from "../screens/login-screen/LoginScreen";

const ArchiveTransports = lazy(
  () => import("../components/transport/ArchiveTransports"),
);
const Transport = lazy(() => import("../components/transport/Transport"));
const UpdateTransportPage = lazy(
  () => import("../components/transport/UpdateTransportPage"),
);
const MapTracking = lazy(() => import("../components/map-tracking/MapTracking"));
const DocDisplayer = lazy(() => import("../components/DocDisplayer"));
const PrivacyPolicy = lazy(
  () => import("../components/privacy-policy/PrivacyPolicy"),
);
const StatusSelection = lazy(
  () => import("../components/status-selection/StatusSelectionCalls"),
);

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<NavigationTester />} />
      <Route path="/status-selection" element={<StatusSelection />} />
      <Route path="/login" element={<LoginScreen />} />
      <Route path="/transports-list" element={<TransportsList />} />
      <Route path="/archive-transports" element={<ArchiveTransports />} />
      <Route path="/transport/:id" element={<Transport order={order} />} />
      <Route path="/update-transport/:id" element={<UpdateTransportPage />} />
      <Route path="/map-tracking/:id" element={<MapTracking />} />
      <Route path="/doc-displayer" element={<DocDisplayer />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
    </Routes>
  );
}
