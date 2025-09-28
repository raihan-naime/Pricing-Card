import { CircleCheck } from 'lucide-react';
import React from 'react';

const PricingFeatures = ({feature}) => {
    return (
        <p className='my-2 flex gap-2'> <CircleCheck></CircleCheck> {feature}</p>
    );
};

export default PricingFeatures;