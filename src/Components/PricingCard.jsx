import React from "react";
import PricingFeatures from "./PricingFeatures";

const PricingCard = ({ pricing }) => {
  const { title, price, description, features } = pricing;
  return (
    <div className="rounded-2xl flex flex-col flex-1 bg-white p-3">
      <div className="bg-[#F0F0F0] rounded-2xl p-2">
        <h1 className="text-2xl">{title}</h1>
        <p>{price}</p>
        <p>{description}</p>
      </div>

      <div className="flex-1">
        {
            features.map((feature, index) => <PricingFeatures key={index} feature={feature}></PricingFeatures>)
        }
      </div>
      <button className="btn w-full">Subscribe</button>
    </div>
  );
};

export default PricingCard;
