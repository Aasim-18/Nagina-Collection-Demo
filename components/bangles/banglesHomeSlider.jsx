"use client";
import React, { useState, useEffect } from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";

const  BanglesHomeSlider = () => {
  // --- UPDATED: Data tailored for a women's dress shop ---
  const sliderData = [
    {
    id: 1,
    title: "Timeless Elegance: Classic Gold Bangles",
    offer: "Our Heritage Collection – 15% Off ✨",
    buttonText1: "Shop Gold",
    buttonText2: "View Designs",
    imgSrc: assets.bangles1_image, // Replace with your image path
    gradient: "from-amber-100 via-yellow-50 to-white",
    theme: {
      text: "text-amber-600",
      bg: "bg-amber-600",
      hoverBg: "hover:bg-amber-700",
    },
  },
  {
    id: 2,
    title: "Modern Sparkle: Diamond Kadas",
    offer: "New Diamond Arrivals 💎",
    buttonText1: "Discover Kadas",
    buttonText2: "Get Inspired",
    imgSrc: assets.bangles2_image, // Replace with your image path
    gradient: "from-sky-100 via-blue-50 to-white",
    theme: {
      text: "text-sky-600",
      bg: "bg-sky-600",
      hoverBg: "hover:bg-sky-700",
    },
  },
  {
    id: 3,
    title: "Ethnic Charm: Kundan & Meenakari Sets",
    offer: "Perfect for Weddings – Starting at $79.99",
    buttonText1: "Shop Ethnic",
    buttonText2: "Explore All",
    imgSrc: assets.bangles3_image, // Replace with your image path
    gradient: "from-emerald-100 via-green-50 to-white",
    theme: {
      text: "text-emerald-600",
      bg: "bg-emerald-600",
      hoverBg: "hover:bg-emerald-700",
    },
  },
 
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderData.length);
    }, 4000); // Slightly increased interval for better readability
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="overflow-hidden relative w-full">
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {sliderData.map((slide) => (
          <div
            key={slide.id}
            className={`flex flex-col-reverse md:flex-row items-center justify-between bg-gradient-to-r ${slide.gradient} py-10 md:px-16 px-6 mt-6 rounded-2xl shadow-lg min-w-full`}
          >
            {/* --- UPDATED: Added text-center for mobile --- */}
            <div className="md:pl-10 mt-10 md:mt-0 text-center md:text-left">
              {/* --- UPDATED: Using dynamic theme color --- */}
              <p className={`md:text-base ${slide.theme.text} pb-2 font-semibold tracking-wide`}>
                {slide.offer}
              </p>
              <h1 className="max-w-lg md:text-[36px] md:leading-[44px] text-2xl font-bold text-gray-800">
                {slide.title}
              </h1>
              {/* --- UPDATED: Centered buttons on mobile --- */}
              <div className="flex items-center justify-center md:justify-start mt-5 gap-3">
                {/* --- UPDATED: Using dynamic theme color --- */}
                <button className={`md:px-9 px-7 md:py-2.5 py-2 ${slide.theme.bg} ${slide.theme.hoverBg} text-white rounded-full font-semibold shadow-md transition`}>
                  {slide.buttonText1}
                </button>
                {/* --- UPDATED: Using dynamic theme color --- */}
                <button className={`group flex items-center gap-2 px-6 py-2 font-semibold ${slide.theme.text} hover:opacity-80`}>
                  {slide.buttonText2}
                  <span className="group-hover:translate-x-1 transition text-lg">→</span>
                </button>
              </div>
            </div>
            {/* --- UPDATED: Image container optimized for fashion --- */}
            <div className="relative w-48 h-64 md:w-72 md:h-96 flex-shrink-0">
              <Image
                src={slide.imgSrc}
                alt="Slide Image"
                fill
                priority={slide.id === 1} // Prioritize loading the first image
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover object-top drop-shadow-xl"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-2 mt-6">
        {sliderData.map((slide, index) => (
          <div
            key={index}
            onClick={() => setCurrentSlide(index)}
            // --- UPDATED: Dot color now matches the active slide's theme ---
            className={`h-3 w-3 rounded-full cursor-pointer transition-all ${
              currentSlide === index ? `${slide.theme.bg} scale-110` : "bg-gray-400/40"
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default  BanglesHomeSlider;