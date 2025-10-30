"use client";
import React from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";
import { useAppContext } from "@/context/AppContext";

const ProductCard = ({ product }) => {
  const { currency, router } = useAppContext();

  return (
    <div
      onClick={() => {
        router.push("/product/" + product._id);
        scrollTo(0, 0);
      }}
      className="group bg-white shadow-sm hover:shadow-pink-200/60 border border-pink-100 rounded-2xl p-3 transition-all duration-300 cursor-pointer flex flex-col items-start gap-2 w-full max-w-[220px]"
    >
      {/* Product Image */}
      <div className="relative w-full h-56 overflow-hidden rounded-xl bg-pink-50 flex items-center justify-center">
        <Image
          src={product.image[0]}
          alt={product.name}
          width={800}
          height={800}
          className="object-cover w-full h-full group-hover:scale-105 transition duration-300"
        />
        <button className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-md hover:bg-pink-100 transition">
          <Image src={assets.heart_icon} alt="heart_icon" width={16} height={16} />
        </button>
      </div>

      {/* Name */}
      <p className="font-semibold text-sm md:text-base text-gray-800 w-full truncate group-hover:text-pink-600 transition">
        {product.name}
      </p>

      {/* Description */}
      <p className="text-[11px] text-gray-500 w-full truncate max-sm:hidden">
        {product.description}
      </p>

      {/* Rating */}
      <div className="flex items-center gap-1 text-xs text-pink-500 font-medium">
        <span>4.5</span>
        <div className="flex items-center">
          {Array.from({ length: 5 }).map((_, i) => (
            <Image
              key={i}
              src={i < 4 ? assets.star_icon : assets.star_dull_icon}
              alt="star_icon"
              width={12}
              height={12}
            />
          ))}
        </div>
      </div>

      {/* Price + Buy Button */}
      <div className="flex items-center justify-between w-full mt-1">
        <p className="text-base font-semibold text-pink-700">
          {currency}
          {product.offerPrice}
        </p>
        <button className="max-sm:hidden px-4 py-1.5 rounded-full text-xs font-medium border border-pink-200 text-pink-600 hover:bg-pink-100 transition-all duration-200">
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default ProductCard;