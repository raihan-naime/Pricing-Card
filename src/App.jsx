import { Suspense, use } from "react";
import "./App.css";

import Navbar from "./Components/Navbar";
import PricingOptions from "./Components/PricingOptions";
import LoadingSpinner from "./Components/LoadingSpinner";
import ResultsChart from "./Components/ResultsChart/ResultsChart";
import PiChart from "./Components/ResultsChart/PiChart";
import axios from "axios";
import MarksChart from "./Components/MarksChart/MarksChart";

const pricingPromise = async () => {
  const res = await fetch("/pricingData.json");
  return res.json();
};
const pricingData = pricingPromise();

const marksPromise = axios.get("marksData.json");

function App() {
  return (
    <>
      <section className="max-w-[1120px] mx-auto">
        <Navbar></Navbar>
        <Suspense fallback={<LoadingSpinner></LoadingSpinner>}>
          <PricingOptions pricingData={use(pricingData)}></PricingOptions>
        </Suspense>

        <ResultsChart></ResultsChart>
        <PiChart></PiChart>
        <Suspense fallback={<LoadingSpinner></LoadingSpinner>}>
          <MarksChart marksPromise={marksPromise}></MarksChart>
        </Suspense>
      </section>
    </>
  );
}

export default App;
