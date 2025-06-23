import { BrowserRouter } from 'react-router-dom'
import { Suspense } from 'react'
import AppRouter from './AppRouter'

export default function RouterProvider() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div style={{ padding: 20 }}>טוען...</div>}>
        <AppRouter />
      </Suspense>
    </BrowserRouter>
  )
}