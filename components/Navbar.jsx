"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { assets } from "@/assets/assets";
import { Heart, ShoppingBag, User, Search } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const router = useRouter();
  const [showMenu, setShowMenu] = useState(false);

  return (
    <nav className="w-full shadow-sm border-b border-pink-200 bg-white sticky top-0 z-50">
      {/* Top Border Accent (Myntra Style) */}
      <div className="h-1 w-full bg-gradient-to-r from-pink-400 via-purple-500 to-pink-300"></div>

      <div className="flex items-center justify-between px-4 md:px-10 lg:px-20 py-3">
        {/* Logo */}
        <div
          className="flex items-center cursor-pointer"
          onClick={() => router.push("/")}
        >
          <Image
            src={assets.logo}
            alt="Logo"
            className="h-10 w-auto md:h-14 object-contain"
          />
        </div>

        {/* Category Links */}
        <div className="hidden md:flex items-center gap-6 font-medium text-gray-700 text-sm">
          <Link href="/women" className="hover:text-pink-600">
            WOMEN
          </Link>
          <Link href="/category/bangles" className="hover:text-pink-600">
            BANGLES
          </Link>
          <Link href="/category/kids" className="hover:text-pink-600">
            KIDS
          </Link>
          <Link href="/" className="hover:text-pink-600">
            HOME
          </Link>
        </div>

        {/* Search Box */}
        <div className="hidden md:flex items-center bg-gray-100 px-3 py-2 rounded-lg w-[350px] focus-within:ring-2 focus-within:ring-pink-400">
          <Search size={18} className="text-gray-500" />
          <input
            className="bg-transparent outline-none text-sm w-full px-2"
            type="text"
            placeholder="Search for products, brands and more"
          />
        </div>

        {/* Right Icons */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
          {/* Profile */}
          <button
            onClick={() => router.push("/signin")}
            className="flex flex-col items-center hover:text-pink-600"
          >
            <User size={20} />
            <span>Profile</span>
          </button>

          {/* Bag */}
          <Link
            href="/cart"
            className="flex flex-col items-center hover:text-pink-600"
          >
            <ShoppingBag size={20} />
            <span>Bag</span>
          </Link>
        </div>

        {/* --- UPDATED MOBILE ICONS --- */}
        {/* All mobile controls are now in this single div. 
            'justify-between' on the parent will push this whole group to the right. */}
        <div className="md:hidden flex items-center gap-4">
          {/* Search (MOVED HERE) */}
          <button onClick={() => router.push("/search")}>
            <Search size={22} className="text-gray-700" />
          </button>

          {/* Account */}
          <button
            onClick={() => router.push("/signin")}
            className="bg-pink-500 text-white px-4 py-1.5 rounded-full text-sm"
          >
            Account
          </button>

          {/* Dropdown Button (MOVED HERE) */}
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="bg-pink-50 text-pink-600 border border-pink-200 px-3 py-1.5 rounded-full text-xs font-medium"
          >
            Shop ▼
          </button>
        </div>
      </div>

      {/* THIS DIV WAS REMOVED
        <div className="md:hidden flex items-center gap-3"> ... </div> 
      */}

      {/* Dropdown Menu (This stays right where it is) */}
      {showMenu && (
        <div className="md:hidden absolute mt-2 right-4 bg-white border border-pink-200 rounded-lg shadow-lg z-50 p-2 text-sm w-32">
          <button
            onClick={() => {
              setShowMenu(false);
              router.push("/category/women");
            }}
            className="block w-full text-left px-3 py-2 hover:bg-pink-50 rounded-md text-pink-600 font-medium"
          >
            Women
          </button>

          <button
            onClick={() => {
              setShowMenu(false);
              router.push("/category/kids");
            }}
            className="block w-full text-left px-3 py-2 hover:bg-pink-50 rounded-md text-pink-600 font-medium"
          >
            Kids
          </button>

          <button
            onClick={() => {
              setShowMenu(false);
              router.push("/category/bangles");
            }}
            className="block w-full text-left px-3 py-2 hover:bg-pink-50 rounded-md text-pink-600 font-medium"
          >
            Bangles
          </button>
        </div>
      )}
    </nav>
  );
}