import { Suspense } from "react";

import { BrowserRouter } from "react-router-dom";

import Loading from "./components/Loading";
import "./i18n";
import AppRouter from "./router/AppRouter";

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loading />}>
        <AppRouter />
      </Suspense>
    </BrowserRouter>
  );
}
