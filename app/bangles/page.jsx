import React from 'react'
import Navbar from '@/components/Navbar'
import BanglesHomeSlider from '@/components/bangles/banglesHomeSlider'
import ProductGrid from '@/components/bangles/ProductGrid'
import Footer from '@/components/Footer'

export default function page() {
  return (
    <>
    <Navbar />
    <BanglesHomeSlider />
    <ProductGrid />
    <Footer />
    
    </>
  )
}
