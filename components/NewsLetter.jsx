import React from "react";

const NewsLetter = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center space-y-4 pt-12 pb-20 px-4">

      <h1 className="md:text-4xl text-2xl font-semibold text-gray-900">
        Subscribe & Get <span className="text-pink-500">20% OFF</span>
      </h1>

      <p className="md:text-base text-sm text-gray-600 max-w-xl">
        Be the first to know about new arrivals, exclusive deals & fashion updates.
      </p>

      <div className="flex items-center max-w-xl w-full bg-white/90 backdrop-blur-sm shadow-lg rounded-lg overflow-hidden border border-gray-200">
        <input
          className="h-12 md:h-14 px-4 w-full outline-none text-gray-700 placeholder-gray-400"
          type="email"
          placeholder="Enter your email address"
        />

        <button
          className="h-12 md:h-14 px-6 md:px-10 bg-[#F8C8DC] hover:pink text-[#4A4A4A] font-medium transition-all duration-200"
        >
          Subscribe
        </button>
      </div>

      <p className="text-xs text-gray-500">
        No spam. Unsubscribe anytime.
      </p>
    </div>
  );
};

export default NewsLetter;
