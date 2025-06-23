import { Routes, Route } from 'react-router-dom'
import { lazy } from 'react'

import CompanyLogin from '../components/CompanyLogin'
import Login from '../components/Login'
import TransportsList from '../components/TransportsList'

const ArchiveTransports = lazy(() => import('../components/ArchiveTransports'))
const Transport = lazy(() => import('../components/Transport'))
const UpdateTransport = lazy(() => import('../components/UpdateTransport'))
const MapTracking = lazy(() => import('../components/MapTracking'))
const DocDisplayer = lazy(() => import('../components/DocDisplayer'))
const PrivacyPolicy = lazy(() => import('../components/PrivacyPolicy'))

export default function AppRouter() {
  return (
    <Routes>
        <Route path="/company-login" element={<CompanyLogin />} />
        <Route path="/login" element={<Login />} />
        <Route path="/transports-list" element={<TransportsList />} />
        <Route path="/archive-transports" element={<ArchiveTransports />} />
        <Route path="/transport/:id" element={<Transport />} />
        <Route path="/update-transport/:id" element={<UpdateTransport />} />
        <Route path="/map-tracking" element={<MapTracking />} />
        <Route path="/doc-displayer" element={<DocDisplayer />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
    </Routes>
  )
}