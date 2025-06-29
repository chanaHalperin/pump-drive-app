import { BrowserRouter } from 'react-router-dom'
import { Suspense } from 'react'
import AppRouter from './router/AppRouter'
import './i18n'
import OptionBar from './components/OptionBar/OptionBar.tsx'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
       <Suspense fallback={<div>loading...</div>}>
       <OptionBar/>
        <AppRouter />
      </Suspense>
    </BrowserRouter>
  )
}