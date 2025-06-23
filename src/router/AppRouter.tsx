import { Routes, Route } from 'react-router-dom'
import { lazy } from 'react'

const CompanyLogin = lazy(() => import('../components/CompanyLogin'))
const Login = lazy(() => import('../components/Login'))
const TransportsList = lazy(() => import('../components/TransportsList'))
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
      <Route path="/transports" element={<TransportsList />} />
      <Route path="/archive" element={<ArchiveTransports />} />
      <Route path="/transport/:id" element={<Transport />} />
      <Route path="/transport/:id/edit" element={<UpdateTransport />} />
      <Route path="/map" element={<MapTracking />} />
      <Route path="/doc" element={<DocDisplayer />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
    </Routes>
  )
}