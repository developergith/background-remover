import React, { useState } from "react";
import { testimonials } from '../../assets/assets';

const Testimonials = () => {
  return (
    <section className="relative py-20 bg-gradient-to-r from-blue-100 via-gray-100 to-blue-200">
      <div className="absolute inset-0 pointer-events-none">
        {/* Subtle background blob decoration */}
        <div className="w-72 h-72 bg-blue-50 rounded-full blur-3xl absolute top-0 left-0 opacity-40 animate-pulse" />
        <div className="w-72 h-72 bg-gray-50 rounded-full blur-3xl absolute bottom-0 right-0 opacity-40 animate-pulse" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 md:px-16">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-800 mb-14">
          What Our Users Say
        </h2>

        <div className="grid gap-8 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="group relative bg-white rounded-3xl border border-gray-100 p-6 sm:p-4 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              {/* Decorative Quotation Mark Icon */}
              <svg
                className="w-10 h-10 text-blue-300 absolute top-6 left-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M7.17 6A5.987 5.987 0 0 0 2 12v4h6v-4H5.17a4 4 0 0 1 4-4V6zM17.17 6A5.987 5.987 0 0 0 12 12v4h6v-4h-2.83a4 4 0 0 1 4-4V6z" />
              </svg>

              <p className="text-gray-700 text-base sm:text-sm leading-relaxed mt-8 mb-6">
                “{testimonial.quote}”
              </p>

              {/* Decorative Stars for Rating */}
              <div className="flex gap-1 mb-4 text-yellow-400">
                {Array(5)
                  .fill(0)
                  .map((_, idx) => (
                    <svg
                      key={idx}
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.121 3.455a1 1 0 00.95.69h3.633c.969 0 1.371 1.24.588 1.81l-2.94 2.14a1 1 0 00-.364 1.118l1.122 3.454c.3.922-.755 1.688-1.539 1.118l-2.94-2.14a1 1 0 00-1.176 0l-2.94 2.14c-.783.57-1.838-.196-1.538-1.118l1.121-3.454a1 1 0 00-.364-1.118L2.757 8.882c-.783-.57-.38-1.81.588-1.81h3.633a1 1 0 00.95-.69l1.121-3.455z" />
                    </svg>
                  ))}
              </div>

              <div className="flex items-center">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.author}
                  className="w-14 h-14 rounded-full border-2 border-blue-500 object-cover"
                />
                <div className="ml-4">
                  <h4 className="text-md font-semibold text-gray-800">{testimonial.author}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                  <p className="text-xs text-blue-600">{testimonial.handle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
