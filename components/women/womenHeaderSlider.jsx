"use client";
import React, { useState, useEffect } from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";

const HeaderSlider = () => {
  // --- UPDATED: Data tailored for a women's dress shop ---
  const sliderData = [
    {
      id: 1,
      title: "Breeze Through Summer in Effortless Style",
      offer: "The Summer Collection – 25% Off ✨",
      buttonText1: "Shop Summer",
      buttonText2: "View Lookbook",
      imgSrc: assets.summer_dress_image, // Replace with your image path
      gradient: "from-amber-100 via-rose-50 to-white",
      theme: {
        text: "text-rose-600",
        bg: "bg-rose-600",
        hoverBg: "hover:bg-rose-700",
      },
    },
    {
      id: 2,
      title: "Own the Night: Elegant Evening Gowns",
      offer: "New Arrivals Just Dropped 💖",
      buttonText1: "Discover Gowns",
      buttonText2: "Get Inspired",
      imgSrc: assets.evening_dress_image, // Replace with your image path
      gradient: "from-slate-200 via-purple-100 to-white",
      theme: {
        text: "text-purple-600",
        bg: "bg-purple-600",
        hoverBg: "hover:bg-purple-700",
      },
    },
    {
      id: 3,
      title: "Your Everyday Chic: Casual & Comfy Dresses",
      offer: "Comfort Meets Style – Starting at $29.99",
      buttonText1: "Shop Casual",
      buttonText2: "Explore All",
      imgSrc: assets.casual_dress_image, // Replace with your image path
      gradient: "from-cyan-100 via-pink-100 to-white",
      theme: {
        text: "text-pink-600",
        bg: "bg-pink-600",
        hoverBg: "hover:bg-pink-700",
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

export default HeaderSlider;