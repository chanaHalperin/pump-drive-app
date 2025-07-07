import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
<<<<<<< HEAD
import './App.css';
import App from './App.tsx';
import { Provider } from 'react-redux';
import { store } from './store.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
=======
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>
);
>>>>>>> 8bfbd21000cbddf6942e034449a3dd4426d723e7
