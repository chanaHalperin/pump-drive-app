import { BrowserRouter } from 'react-router-dom'
import { Suspense } from 'react'
import AppRouter from './router/AppRouter'
import Loading from './components/Loading'
import './i18n'
// import TransportButtons from './components/TransportButtons';

export default function App() {  
  return (
    // <TransportButtons status={2} />
    <BrowserRouter>
       <Suspense fallback={<Loading/>}>
        <AppRouter />
      </Suspense>
    </BrowserRouter>
  )
}
