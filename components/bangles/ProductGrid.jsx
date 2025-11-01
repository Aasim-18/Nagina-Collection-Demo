import React from "react";
import ProductCard from '@/components/women/womensCard'; 
import { assets } from "@/assets/assets";
import Image from "next/image";

// --- MOCK DATA ---
// TODO: Replace this with your actual data from an API or database.
// I'm using the image you provided as the first item.
const mockProducts = [
 {
    _id: "1",
    name: "Classic Gold Bangle Set",
    description: "Set of 6 traditional 22-karat gold-plated bangles.",
    image: assets.bangles_product1_Image, // Replace with your image path
    rating: 4.8,
    offerPrice: 3999,
  },
  {
    _id: "2",
    name: "Diamond-Studded Kada",
    description: "Elegant single kada bracelet with American diamonds.",
    image: assets.bangles_product2_Image, // Replace with your image path
    rating: 4.9,
    offerPrice: 7999,
  },
  {
    _id: "3",
    name: "Oxidized Silver Jhumki Bangles",
    description: "Boho-style oxidized silver bangles with attached jhumkis.",
    image: assets.bangles_product3_Image, // Replace with your image path
    rating: 4.5,
    offerPrice: 1499,
  },
  {
    _id: "4",
    name: "Hand-Painted Meenakari Set",
    description: "Vibrant, handcrafted Meenakari bangles, perfect for ethnic wear.",
    image: assets.bangles_product4_Image, // Replace with your image path
    rating: 4.7,
    offerPrice: 2499,
  },
  {
    _id: "5",
    name: "Pearl and Kundan Bangle",
    description: "A beautiful statement piece combining Kundan work with pearls.",
    image: assets.bangles_product5_Image, // Replace with your image path
    rating: 4.6,
    offerPrice: 3199,
  },
  {
    _id: "6",
    name: "Colorful Glass Bangle Box",
    description: "Box of 24 multi-colored glass bangles for mix-and-match.",
    image: assets.bangles_product6_Image, // Replace with your image path
    rating: 4.3,
    offerPrice: 999,
  },
  {
    _id: "7",
    name: "Sleek Rose Gold Bracelet",
    description: "Modern, minimalist rose gold bracelet for daily wear.",
    image: assets.bangles_product7_Image, // Replace with your image path
    rating: 4.4,
    offerPrice: 1899,
  },
  {
    _id: "8",
    name: "Antique Temple Jewellery Kadas",
    description: "Set of 2 antique-finish kadas with intricate temple design.",
    image: assets.bangles_product8_Image, // Replace with your image path
    rating: 4.8,
    offerPrice: 5499,
  },
  {
    _id: "9",
    name: "Jaipuri Lac Bangle Set",
    description: "Traditional Jaipuri lac bangles with stone embellishments.",
    image: assets.bangles_product9_Image, // Replace with your image path
    rating: 4.5,
    offerPrice: 1299,
  },
  {
    _id: "10",
    name: "Thread-Wrapped Silk Bangle Set",
    description: "Colorful silk thread-wrapped bangles for festive occasions.",
    image: assets.bangles_product10_Image, // Replace with your image path
    rating: 4.2,
    offerPrice: 799,
  },

];
// --- END MOCK DATA ---


const ProductGrid = () => {
  // In a real app, you would fetch products here, e.g.:
  // const [products, setProducts] = useState([]);
  // useEffect(() => {
  //   fetch('/api/products?category=women')
  //     .then(res => res.json())
  //     .then(data => setProducts(data));
  // }, []);
  
  const products = mockProducts; // Using mock data for now

  return (
    <section className="w-full py-12">
      {/* Section Title */}
      <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
        Shop Our Collection
      </h2>

      {/* Responsive Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 justify-items-center">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;