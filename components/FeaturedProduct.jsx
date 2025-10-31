import React from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";

const products = [
  {
    id: 1,
    image: assets.girl_image_forCard,
    title: "Elegance in Every Move",
    description: "Step into timeless beauty with our premium ethnic & fusion wear.",
  },
  {
    id: 2,
    image: assets.bangles_Card_Image,
    title: "Golden Charm Bangles",
    description: "Add sparkle to every moment with handcrafted premium bangle sets.",
  },
  {
    id: 3,
    image: assets.kids_fashion_image,
    title: "Graceful Wrist Adornments",
    description: "Designed to elevate your festive looks with sophistication & grace.",
  },
];

const FeaturedProduct = () => {
  return (
    <div className="mt-16">
      {/* Section Title */}
      <div className="flex flex-col items-center">
        <p className="text-3xl font-semibold text-gray-800 tracking-wide">Featured Collection</p>
        <div className="w-36 h-1 bg-gradient-to-r from-pink-400 to-orange-400 rounded-full mt-2"></div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-12 md:px-14 px-4">
        {products.map(({ id, image, title, description }) => (
          <div
            key={id}
            className="relative group overflow-hidden rounded-xl shadow-md hover:shadow-2xl transition-all duration-500"
          >
            {/* Image */}
            <Image
              src={image}
              alt={title}
              className="w-full h-[420px] object-cover transform group-hover:scale-110 transition-all duration-700"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80"></div>

            {/* Content */}
            <div className="absolute bottom-6 left-6 text-white space-y-2 translate-y-5 group-hover:translate-y-0 transition-all duration-500">
              <p className="text-2xl font-semibold drop-shadow-md">{title}</p>
              <p className="text-sm max-w-64 leading-5 opacity-90">{description}</p>

              <button className="mt-2 bg-gradient-to-r from-pink-500 to-orange-500 text-white text-sm px-5 py-2 rounded-full flex items-center gap-1 hover:opacity-90 transition">
                Discover Now
                <Image src={assets.redirect_icon} alt="arrow" className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedProduct;
