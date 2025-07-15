import { lazy } from "react";

import { Route, Routes } from "react-router-dom";

import Login from "../components/Login/Login";
import NavigationTester from "../components/NavigationTester";
import TransportsList from "../components/Transport/TransportsList";
import TransportButtons from "../components/TransportButtons";

const ArchiveTransports = lazy(
  () => import("../components/Transport/ArchiveTransports"),
);
const Transport = lazy(() => import("../components/Transport/Transport"));
const UpdateTransport = lazy(
  () => import("../components/Transport/UpdateTransport"),
);
const MapTracking = lazy(() => import("../components/MapTracking/MapTracking"));
const DocDisplayer = lazy(() => import("../components/DocDisplayer"));
const PrivacyPolicy = lazy(
  () => import("../components/PrivacyPolicy/PrivacyPolicy"),
);
const StatusSelection = lazy(
  () => import("../components/StatusSelection/StatusSelectionCalls"),
);

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<NavigationTester />} />
      <Route path="/status-selection" element={<StatusSelection />} />
      <Route path="/login" element={<Login />} />
      <Route path="/transports-list" element={<TransportsList />} />
      <Route path="/archive-transports" element={<ArchiveTransports />} />
      <Route path="/transport/:id" element={<Transport />} />
      <Route path="/update-transport/:id" element={<UpdateTransport />} />
      <Route path="/map-tracking" element={<MapTracking />} />
      <Route path="/doc-displayer" element={<DocDisplayer />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route
        path="/transport-buttons"
        element={<TransportButtons status={2} />}
      />
    </Routes>
  );
}
