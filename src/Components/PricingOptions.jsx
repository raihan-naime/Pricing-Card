import { PrinterIcon } from "lucide-react";
import PricingCard from "./PricingCard";
import DaisyCard from "./DaisyCard/DaisyCard";

const PricingOptions = ({ pricingData }) => {
  return (
    <div>
      <h2 className="text-3xl text-purple-600">Get Our Membership</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 bg-[#F5F5F0] p-5 rounded-xl">
        {/* {pricingData.map((pricing) => (
          <PricingCard key={pricing.id} pricing={pricing}></PricingCard>
        ))} */}

        {
            pricingData.map(pricing => <DaisyCard key={pricing.id} pricing={pricing}></DaisyCard>)
        }
      </div>
    </div>
  );
};

export default PricingOptions;
