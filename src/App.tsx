import { BrowserRouter } from 'react-router-dom'
import { Suspense } from 'react'
import AppRouter from './router/AppRouter'
import DeliveryCard from './components/DeliveryCard'; 

export default function App() {
  const delivery = {
    location: "Tel Aviv",
    date: new Date(),
    status: "active",
    color: "bg-green-100"
  };

  return (
    <div className="App">
      <h1>Delivery Information</h1>
      <DeliveryCard delivery={delivery} /> 
    </div>
  );

  // return (
  //   <BrowserRouter>
  //      <Suspense fallback={<div>loading...</div>}>
  //       <AppRouter />
  //     </Suspense>
  //   </BrowserRouter>
  // )
}