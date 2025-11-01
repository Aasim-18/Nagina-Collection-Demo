"use client";
import React from "react";
import { assets } from "@/assets/assets"; // Assuming assets has heart_icon, etc.
import Image from "next/image";
import { useAppContext } from "@/context/AppContext"; // Assuming you have this context
import { ShoppingBag } from "lucide-react";

const ProductCard = ({ product }) => {
  // Use placeholder context if you don't have one set up yet
  const router = { push: (path) => console.log("Routing to:", path) };
  const currency = "₹";
  // const { currency, router } = useAppContext(); // Uncomment this if your context is ready

  // Calculate rating dynamically
  const ratingValue = product.rating ? product.rating.toFixed(1) : "N/A";
  const fullStars = product.rating ? Math.floor(product.rating) : 0;

  // Handler for adding to wishlist
  const handleWishlistClick = (e) => {
    e.stopPropagation(); // Prevents card navigation
    console.log("Added to wishlist:", product._id);
    // Add your wishlist logic here
  };

  // Handler for adding to cart
  const handleAddToCart = (e) => {
    e.stopPropagation(); // Prevents card navigation
    console.log("Added to cart:", product._id);
    // Add your cart logic here
  };

  return (
    <div
      onClick={() => {
        router.push("/product" + product._id);
        if (typeof window !== "undefined") {
          window.scrollTo(0, 0);
        }
      }}
      className="group bg-white shadow-sm hover:shadow-pink-200/60 border border-pink-100 rounded-2xl p-3 transition-all duration-300 cursor-pointer flex flex-col items-start gap-2 w-full max-w-[280px]"
    >
      {/* Product Image */}
      <div className="relative w-full aspect-square overflow-hidden rounded-xl bg-pink-50 flex items-center justify-center">
       <Image
  src={Array.isArray(product.image) ? product.image[0] : product.image || "/placeholder.jpg"}
  alt={product.name}
  width={800}
  height={800}
  className="object-cover w-full h-full group-hover:scale-105 transition duration-300"
/>

        <button
          onClick={handleWishlistClick}
          className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-md hover:bg-pink-100 transition"
        >
          {/* Make sure assets.heart_icon is defined in your assets file */}
          <Image src={assets.heart_icon || '/icons/heart.png'} alt="heart_icon" width={16} height={16} />
        </button>
      </div>

      {/* Name */}
      <p className="font-semibold text-sm md:text-base text-gray-800 w-full truncate group-hover:text-pink-600 transition">
        {product.name}
      </p>

      {/* Rating */}
      <div className="flex items-center gap-1 text-xs text-pink-500 font-medium">
        <span>{ratingValue}</span>
        <div className="flex items-center">
          {Array.from({ length: 5 }).map((_, i) => (
            <Image
              key={i}
              // Make sure these assets are defined
              src={i < fullStars ? (assets.star_icon || '/icons/star.png') : (assets.star_dull_icon || '/icons/star_dull.png')}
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

        {/* Desktop Button */}
        <button
          onClick={handleAddToCart}
          className="hidden sm:block px-4 py-1.5 rounded-full text-xs font-medium border border-pink-200 text-pink-600 hover:bg-pink-100 transition-all duration-200"
        >
          Buy Now
        </button>

        {/* Mobile Icon Button */}
        <button
          onClick={handleAddToCart}
          className="sm:hidden p-1.5 rounded-full border border-pink-200 text-pink-600 hover:bg-pink-100"
        >
          <ShoppingBag size={16} />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;