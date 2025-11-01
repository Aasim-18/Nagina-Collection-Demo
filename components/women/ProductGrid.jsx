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
  name: "Elegant Mustard Embroidered Suit",
  description: "Beautifully embroidered traditional suit with dupatta.",
  image: assets.women_product09_Image,
  rating: 4.8,
  offerPrice: 4999,
},

{
  _id: "2",
  name: "Royal Anarkali Gown",
  description: "Stunning floor-length anarkali made with premium silk fabric.",
  image: assets.women_product08_Image,
  rating: 4.6,
  offerPrice: 6999,
},

{
  _id: "3",
  name: "Casual Floral Kurti Set",
  description: "Soft cotton floral kurti with palazzo pants.",
  image: assets.women_product07_Image,
  rating: 4.4,
  offerPrice: 1999,
},

{
  _id: "4",
  name: "Designer Lehenga Choli",
  description: "Hand-embroidered lehenga with matching dupatta.",
  image: assets.women_product06_Image,
  rating: 4.7,
  offerPrice: 12999,
},

{
  _id: "5",
  name: "Daily Wear Cotton Saree",
  description: "Lightweight & comfortable saree for daily wear.",
  image: assets.women_product05_Image,
  rating: 4.2,
  offerPrice: 1499,
},

{
  _id: "6",
  name: "Premium Banarasi Saree",
  description: "Rich banarasi silk saree with golden zari detailing.",
  image: assets.women_product04_Image,
  rating: 4.9,
  offerPrice: 9999,
},

{
  _id: "7",
  name: "Trendy Western Co-Ord Set",
  description: "Stylish co-ord set perfect for outings & parties.",
  image: assets.women_product002_Image,
  rating: 4.3,
  offerPrice: 2799,
},

{
  _id: "8",
  name: "Party Wear Sequin Dress",
  description: "Fancy sequin dress for evening parties.",
  image: assets.women_product001_Image,
  rating: 4.5,
  offerPrice: 3499,
},

{
  _id: "9",
  name: "Soft Winter Shawl",
  description: "Warm & cozy winter shawl with elegant border.",
  image: assets.women_product01_Image,
  rating: 4.6,
  offerPrice: 1199,
},

{
  _id: "10",
  name: "Classic Denim Jacket",
  description: "Trendy denim jacket ideal for casual looks.",
  image:assets.women_product10_Image,
  rating: 4.4,
  offerPrice: 2499,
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