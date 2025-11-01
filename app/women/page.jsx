'use client'
import React, { Component } from 'react';
import Navbar from "@/components/Navbar";
import HeaderSlider from '@/components/women/womenHeaderSlider';
import ProductCard from '@/components/women/womensCard'  
import ProductGrid from '@/components/women/ProductGrid'
import Footer from "@/components/Footer";

export default function women() {
   {
    return (
      <>
        <Navbar />
        <HeaderSlider />
         <ProductGrid />
        <Footer />
       


      </>
    )
  }
}
