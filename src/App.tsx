import { BrowserRouter } from 'react-router-dom'
import { Suspense, useEffect } from 'react'
import AppRouter from './router/AppRouter'
import './i18n'
import UserAvatar from './components/UserAvatar';
import { useAppDispatch } from "./hooks/useRedux";
import { fetchUser } from './redux/slices/ConnectUser';


export default function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const token = localStorage.getItem("tokenIdForSSO");
    if (token) {
      dispatch(fetchUser(token));
    }
  }, []);

  return (
    <BrowserRouter>
      <UserAvatar />
      <Suspense fallback={<div>loading...</div>}>
        <AppRouter />
      </Suspense>
    </BrowserRouter>
  );
}
