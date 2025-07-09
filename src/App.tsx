import { BrowserRouter } from 'react-router-dom'
import { Suspense } from 'react'
import AppRouter from './router/AppRouter'
import Loading from './components/Loading'
import './i18n'
import OptionBar from './components/OptionBar/OptionBar'

export default function App() {  
  return (
    <BrowserRouter>
      <Suspense fallback={<Loading />}>
        <OptionBar />
        <AppRouter />
      </Suspense>
    </BrowserRouter>
  )
}
