"use client";
import React, { useState, useEffect } from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";

const HeaderSlider = () => {
  const sliderData = [
    {
    id: 1,
    title: "The Grand Ethnic Gala: Sparkle & Shine!",
    offer: "Up to 60% Off Sarees & Kurtis 💖",
    buttonText1: "Shop Women",
    buttonText2: "View Collection",
    imgSrc: assets.ethnic_sale_image, // Replace with your image path
    bg: "bg-amber-200",
    gradient: "from-amber-200 via-amber-100 to-white",
  },
  {
    id: 2,
    title: "Bangle Bonanza: Adorn Your Wrists!",
    offer: "Buy 2 Get 1 Free on All Bangles ✨",
    buttonText1: "Shop Bangles",
    buttonText2: "Explore Designs",
    imgSrc: assets.bangle_sale_image, // Replace with your image path
    bg: "bg-rose-200",
    gradient: "from-rose-200 via-rose-100 to-white",
  },
  {
    id: 3,
    title: "Festive Favourites: Lehengas & Jewellery",
    offer: "Flat 40% Off The Festive Edit 💥",
    buttonText1: "Shop Lehengas",
    buttonText2: "See Jewellery",
    imgSrc: assets.festive_sale_image, // Replace with your image path
    bg: "bg-red-200",
    gradient: "from-red-200 via-red-100 to-white",
  },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderData.length);
    }, 3500);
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
            <div className="md:pl-10 mt-10 md:mt-0">
              <p className="md:text-base text-rose-600 pb-2 font-semibold tracking-wide">{slide.offer}</p>
              <h1 className="max-w-lg md:text-[36px] md:leading-[44px] text-2xl font-bold text-gray-800">
                {slide.title}
              </h1>
              <div className="flex items-center mt-5 gap-3">
                <button className="md:px-9 px-7 md:py-2.5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-full font-semibold shadow-md transition">
                  {slide.buttonText1}
                </button>
                <button className="group flex items-center gap-2 px-6 py-2 font-semibold text-rose-700 hover:text-rose-900">
                  {slide.buttonText2}
                  <span className="group-hover:translate-x-1 transition text-lg">→</span>
                </button>
              </div>
            </div>
            <div className="flex items-center flex-1 justify-center">
              <Image className="md:w-72 w-48 drop-shadow-xl" src={slide.imgSrc} alt="Slide" />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-2 mt-6">
        {sliderData.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-3 w-3 rounded-full cursor-pointer transition-all ${
              currentSlide === index ? "bg-rose-600 scale-110" : "bg-gray-400/40"
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default HeaderSlider;