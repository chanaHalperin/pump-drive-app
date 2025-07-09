import { BrowserRouter } from 'react-router-dom'
import { Suspense } from 'react'
import AppRouter from './router/AppRouter'
import Loading from './components/Loading'
import './i18n'
import TransportDatePicker from './components/TransportDateFilter/TransportDatePicker';

export default function App() {
  return (
    <BrowserRouter>
       <Suspense fallback={<Loading/>}>
        <AppRouter />
      </Suspense>
    </BrowserRouter>
  )
}