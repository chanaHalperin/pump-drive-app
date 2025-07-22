import { BrowserRouter } from 'react-router-dom'
import { Suspense, useEffect } from 'react'
import AppRouter from './router/AppRouter'
import './i18n'
import UserAvatar from './components/UserAvatar';
import Loading from './components/Loading';


export default function App() {
  return (
    <BrowserRouter>
      <UserAvatar />
      <Suspense fallback={<Loading />}>
        <AppRouter />
      </Suspense>
    </BrowserRouter>
  );
}
