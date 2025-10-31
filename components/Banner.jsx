import React from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";

const Banner = () => {
  return (
    // Main container for the banner image
    // Relative for potential future overlays, but not strictly needed if image is self-contained.
    // 'w-full' ensures it takes full available width.
    // 'aspect-[3/1]' (or similar) maintains aspect ratio on desktop.
    // 'aspect-[2/1]' (or similar) for mobile to potentially make it taller if needed.
    // 'my-16 rounded-xl overflow-hidden' for styling.
    <div className="relative w-full aspect-[2/1] sm:aspect-[3/1] md:aspect-[4/1] bg-pink-50 my-16 rounded-xl overflow-hidden">
      {/*
        This single Image component will handle the entire banner image.
        'fill' makes it expand to cover its parent div.
        'priority' for optimal loading.
        'sizes' for responsive image selection by Next.js.
        'object-cover' ensures it covers the area, potentially cropping edges if aspect ratios mismatch.
        'object-center' keeps the center of the image visible.
      */}
      <Image
        src={assets.banner_Image} // This should be the path to your full banner image
        alt="Promotional Banner"
        fill
        priority
        sizes="(max-width: 768px) 100vw, 100vw" // Adjust sizes if you have more complex breakpoints
        className="object-cover object-center" // Ensures image covers the space and stays centered
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center space-y-3 sm:space-y-4 px-4 sm:px-6 md:px-8">
        {/* Title */}
        <h2 className="text-xl sm:text-2xl md:text-4xl font-semibold max-w-xs sm:max-w-sm md:max-w-md text-gray-800">
          Discover Your Signature Style
        </h2>

        {/* Description */}
        <p className="text-sm sm:text-base md:text-lg max-w-xs sm:max-w-sm md:max-w-lg font-medium text-gray-600">
          Explore the latest trends in chic dresses, tops, and accessories.
        </p>

        {/* Button */}
        <button className="group flex items-center justify-center gap-2 px-6 sm:px-8 py-2 sm:py-3 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full text-white font-semibold text-sm sm:text-base shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 mt-4">
          Shop Now
          <Image
            className="group-hover:translate-x-1 transition"
            src={assets.arrow_icon_white}
            alt="arrow_icon_white"
            width={16}
            height={16}
          />
        </button>
      </div>
    </div>
  );
};

export default Banner;