import React from 'react';
import { plans } from '../../assets/assets';
import PricingCards from './PricingCards';

const Pricing = () => {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-20 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
            Choose Your Perfect Package
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-gray-600">
            Select from our carefully curated photography packages designed to meet your specific needs and budget.
          </p>
        </div>
        
        {/* Optional: Pricing Cards could go here in the future */}

        <PricingCards/>


      </div>
    </section>
  );
};

export default Pricing;
