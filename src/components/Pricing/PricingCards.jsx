import React from 'react';
import { plans } from '../../assets/assets';

const PricingCards = () => {
  return (
    <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {plans.map((plan) => (
  <div
    key={plan.id}
    className={`relative border rounded-2xl p-6 shadow-md transform transition duration-300 hover:scale-105 hover:shadow-xl flex flex-col ${
      plan.popular ? 'bg-indigo-50 border-indigo-300' : 'bg-white'
    }`}
  >
    {/* Popular Badge */}
    {plan.popular && (
      <div className="absolute top-4 right-4 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
        Most Popular
      </div>
    )}

    <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
    <p className="text-4xl font-extrabold text-indigo-600 mb-2">₹{plan.price}</p>

    {/* Highlighted Credits */}
    <p className="inline-block bg-indigo-100 text-indigo-700 text-sm font-semibold px-3 py-1 rounded-full mb-4 w-fit">
      {plan.credits} credits
    </p>

    <p className="text-gray-600 text-base flex-grow">{plan.description}</p>

    {/* Dynamic Features List */}
    <ul className="mt-4 mb-6 space-y-2 text-sm text-gray-700">
  {plan.features?.map((feature, index) => (
    <li key={index} className="flex items-center">
      <span className="text-indigo-500 mr-2">✓</span>
      {feature}
    </li>
  ))}
</ul>


    <button className="mt-auto bg-indigo-600 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors duration-300">
      Choose Plan
    </button>
  </div>
))}

    </div>
  );
};

export default PricingCards;
