
import { Suspense, use } from 'react';
import './App.css'

import Navbar from './Components/Navbar'
import PricingOptions from './Components/PricingOptions';
import LoadingSpinner from './Components/LoadingSpinner';

const pricingPromise = async () =>{
  const res = await fetch('/pricingData.json');
  return res.json();
}
const pricingData = pricingPromise()

function App() {


  return (
    <>

      <section className='max-w-[1120px] mx-auto'>
        <Navbar></Navbar>
      <Suspense fallback={<LoadingSpinner></LoadingSpinner>}>
        <PricingOptions pricingData={use(pricingData)}></PricingOptions>
      </Suspense>
      </section>
      

    </>
  )
}

export default App
