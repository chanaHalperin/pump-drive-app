import { lazy } from "react";

import { Route, Routes } from "react-router-dom";

import NavigationTester from "../components/NavigationTester";
import TransportsList from "../components/Transport/TransportsList";
import LoginScreen from "../screens/loginScreen/LoginScreen";

const ArchiveTransports = lazy(
  () => import("../components/Transport/ArchiveTransports"),
);
const Transport = lazy(() => import("../components/Transport/Transport"));
const UpdateTransportPage = lazy(
  () => import("../components/Transport/UpdateTransportPage"),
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
  const order = {
    date: '2023-10-01',
    location: 'Location A',
    contact: {
      name: 'John Doe',
      phone: '123-456-7890',
    },
    customer: {
      name: 'Jane Smith',
      phone: '098-765-4321',
    },
    transportNumber: 'TN12345',
    pumpStatus: 'Operational',
    quantityBefore: 100,
    quantityPlus: 50,
    pumpType: 'Type A',
    rubberHose: 'Yes',
    concreteType: 'Type B',
    waiting: false,
    transfer: true,
    vibrationAmount: 5,
    driverNotes: 'Driver is on time.',
    operationNotes: 'All systems go.',
  };

  return (
    <Routes>
      <Route path="/" element={<NavigationTester />} />
      <Route path="/status-selection" element={<StatusSelection />} />
      <Route path="/login" element={<LoginScreen />} />
      <Route path="/transports-list" element={<TransportsList />} />
      <Route path="/archive-transports" element={<ArchiveTransports />} />
      <Route path="/transport/:id" element={<Transport order={order}/>} />
      <Route path="/map-tracking" element={<MapTracking />} />
      <Route path="/update-transport/:id" element={<UpdateTransportPage />} />
      <Route path="/map-tracking/:id" element={<MapTracking />} />
      <Route path="/doc-displayer" element={<DocDisplayer />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
    </Routes>
  );
}
