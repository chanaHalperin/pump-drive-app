import { BrowserRouter } from 'react-router-dom'
import { Suspense } from 'react'
import AppRouter from './router/AppRouter'
import './locale/i18n'
import OptionBar from './components/OptionBar/OptionBar'
import Footer from './components/Footer/Footer'
export default function App() {
  return (
    <BrowserRouter>
       <Suspense fallback={<div>loading...</div>}>
       <OptionBar/>
        <AppRouter />
        <Footer/>
      </Suspense>
    </BrowserRouter>
  )
}

