
'use client'
import React from "react";
import HeaderSlider from "@/components/HeaderSlider";
import HomeProducts from "@/components/HomeProducts";
import Banner from "@/components/Banner";
import NewsLetter from "@/components/NewsLetter";
import FeaturedProduct from "@/components/FeaturedProduct";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <>
      {/* Floating animated gradient background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 w-[500px] h-[500px] bg-pink-300 opacity-30 rounded-full blur-[120px]"
          animate={{ x: [0, 100, -100, 0], y: [0, -50, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-purple-300 opacity-30 rounded-full blur-[120px]"
          animate={{ x: [0, -120, 120, 0], y: [0, 80, -80, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <Navbar />

      {/* Main Content Wrapper */}
      <div className="px-6 md:px-16 lg:px-32 pt-6 space-y-16">

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl shadow-xl bg-white/40 backdrop-blur-xl p-10 flex flex-col md:flex-row items-center gap-8"
        >
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
              Shop Style. Live Beautiful 💖
            </h1>
            <p className="text-gray-600 text-lg">
              Trendy gadgets & accessories to express your vibe ✨
            </p>
            <button className="px-8 py-3 rounded-full text-white font-semibold bg-gradient-to-r from-pink-500 to-purple-500 shadow-lg hover:shadow-xl hover:scale-105 transition">
              Explore Now ✨
            </button>
          </div>
          <motion.img
            src="https://res.cloudinary.com/ds8908v8l/image/upload/v1761824234/images_2_akwxpz.jpg"
            alt="hero"
            className="w-[300px] md:w-[420px]"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
          />
        </motion.div>

        <HeaderSlider />
        <HomeProducts />
        <FeaturedProduct />
        <Banner />
        <NewsLetter />
      </div>

      <Footer />
    </>
  );
}

