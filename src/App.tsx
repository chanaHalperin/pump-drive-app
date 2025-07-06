import { BrowserRouter } from 'react-router-dom'
import { Suspense } from 'react'
import AppRouter from './router/AppRouter'
import Loading from './components/Loading'
export default function App() {
  return (
    <Loading />
    // <BrowserRouter>
    //    <Suspense fallback={<div>loading...</div>}>
    //     <AppRouter />
    //   </Suspense>
    // </BrowserRouter>
  )
}