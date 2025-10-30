"use client";
import React, { useState } from "react";
import { assets } from "@/assets/assets";
import Link from "next/link";
import { useAppContext } from "@/context/AppContext";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const { isSeller, router } = useAppContext();
  const [openCategories, setOpenCategories] = useState(false);

  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-32 py-4 border-b bg-[#fdf2f8] border-pink-200 text-gray-700 shadow-sm">
      {/* Logo */}
      <Image
        className="cursor-pointer h-12 w-auto md:h-16 object-contain"
        onClick={() => router.push("/all-products")}
        src={assets.logo}
        alt="logo"
      />

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-6">
        <Link href="/" className="hover:text-[#c26db8] font-medium transition">
          Home
        </Link>

        {/* Categories Dropdown */}
        <div className="relative">
          <button
            onClick={() => setOpenCategories(!openCategories)}
            className="flex items-center gap-1 hover:text-[#c26db8] font-medium"
          >
            Categories <ChevronDown className="h-4 w-4" />
          </button>

          <AnimatePresence>
            {openCategories && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 5 }}
                className="absolute top-8 left-0 bg-white shadow-lg border border-pink-200 rounded-xl py-2 w-40 z-20"
              >
                <Link
                  href="/all-products"
                  className="block px-4 py-2 hover:bg-pink-50"
                >
                  All Products
                </Link>
                <Link
                  href="/category/bangles"
                  className="block px-4 py-2 hover:bg-pink-50"
                >
                  Bangles
                </Link>
                <Link
                  href="/category/clothes"
                  className="block px-4 py-2 hover:bg-pink-50"
                >
                  Clothes
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <Link href="/all-products" className="hover:text-[#c26db8] font-medium transition">
          Shop
        </Link>
        <Link href="/about" className="hover:text-[#c26db8] font-medium transition">
          About Us
        </Link>
        <Link href="/contact" className="hover:text-[#c26db8] font-medium transition">
          Contact
        </Link>

        {isSeller && (
          <button
            onClick={() => router.push("/seller")}
            className="text-xs bg-white border border-pink-300 px-4 py-1.5 rounded-full hover:bg-pink-50"
          >
            Seller Dashboard
          </button>
        )}
      </div>

      {/* Right Side Icons */}
      <div className="hidden md:flex items-center gap-4">
        <Image className="w-4 h-4" src={assets.search_icon} alt="search icon" />
        <button
          onClick={() => router.push("/signin")}
          className="flex items-center gap-2 text-sm bg-[#c26db8] text-white px-4 py-2 rounded-full hover:bg-[#b35aa8]"
        >
          <Image className="w-4 h-4" src={assets.user_icon} alt="user icon" />
          Account
        </button>
      </div>

      {/* Mobile */}
      <div className="md:hidden flex items-center gap-3">
        {isSeller && (
          <button
            onClick={() => router.push("/seller")}
            className="text-xs bg-white border border-pink-300 px-4 py-1.5 rounded-full hover:bg-pink-50"
          >
            Dashboard
          </button>
        )}
        <button
          onClick={() => router.push("/signin")}
          className="flex items-center gap-2 bg-[#c26db8] text-white px-4 py-2 rounded-full"
        >
          <Image className="w-4 h-4" src={assets.user_icon} alt="user icon" />
          Account
        </button>
      </div>
    </nav>
  );
}