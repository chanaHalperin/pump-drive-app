import { BrowserRouter } from 'react-router-dom'
import { Suspense } from 'react'
import AppRouter from './router/AppRouter'

export default function App() {
  return (
    <BrowserRouter>
       <Suspense fallback={<div style={{ padding: 20 }}>loading...</div>}>
        <AppRouter />
      </Suspense>
    </BrowserRouter>
  )
}

