import React, { useState, useRef } from 'react';
import { categories, images } from '../../assets/assets';
import { Sparkles } from 'lucide-react';

const BgSlider = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [activeCategory, setActiveCategory] = useState('People');
  const containerRef = useRef(null);
  const isDragging = useRef(false);

  const imageSet = images[activeCategory];

  const updateSliderPosition = (clientX) => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    let newPos = (x / rect.width) * 100;
    newPos = Math.max(0, Math.min(100, newPos)); // Clamp between 0 and 100
    setSliderPosition(newPos);
  };

  const handleMouseDown = (e) => {
    isDragging.current = true;
    updateSliderPosition(e.clientX);
  };

  const handleMouseMove = (e) => {
    if (isDragging.current) {
      updateSliderPosition(e.clientX);
    }
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleTouchMove = (e) => {
    if (e.touches.length > 0) {
      updateSliderPosition(e.touches[0].clientX);
    }
  };

  return (
    <div
      className="mb-10 mt-20 relative px-4 select-none"
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchEnd={handleMouseUp}
    >
      {/* Section Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-900 mb-8 md:mb-12">
        Stunning Quality
      </h2>

      {/* Category Buttons */}
      <div className="flex justify-center mb-10 flex-wrap">
        <div className="inline-flex flex-wrap gap-2 sm:gap-3 bg-gray-100 p-2 rounded-full justify-center max-w-full">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-4 sm:px-6 py-2 text-sm sm:text-base rounded-full font-medium transition-colors duration-300 ${
                activeCategory === category
                  ? 'bg-white text-gray-900 shadow'
                  : 'text-gray-600 hover:bg-gray-200'
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Image Comparison Container */}
      <div
        ref={containerRef}
        className="relative w-full max-w-4xl mx-auto aspect-video rounded-xl overflow-hidden shadow-lg border border-gray-200 cursor-pointer"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onTouchStart={(e) => updateSliderPosition(e.touches[0].clientX)}
        onTouchMove={handleTouchMove}
      >
        {/* Checkerboard Background */}
        <div className="absolute inset-0 z-0 bg-[linear-gradient(45deg,_#ccc_25%,_transparent_25%,_transparent_75%,_#ccc_75%,_#ccc),_linear-gradient(45deg,_#ccc_25%,_transparent_25%,_transparent_75%,_#ccc_75%,_#ccc)] bg-[length:20px_20px] bg-[position:0_0,_10px_10px]" />

        {/* Removal Image (background removed) clipped */}
        <img
          src={imageSet.removal}
          alt="Removed"
          className="absolute top-0 left-0 w-full h-full object-cover z-10"
          style={{
            clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
          }}
        />

        {/* Original Image always visible above */}
        <img
          src={imageSet.original}
          alt="Original"
          className="absolute top-0 left-0 w-full h-full object-cover z-20"
        />

        {/* Slider Line */}
        <div
          className="absolute top-0 bottom-0 z-30 w-1 bg-indigo-500"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
        />

        {/* Slider Handle with Icon */}
        <div
          className="absolute top-1/2 z-40 transform -translate-y-1/2 -translate-x-1/2 pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="bg-indigo-600 text-white p-2 rounded-full shadow-lg">
            <Sparkles size={20} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BgSlider;
