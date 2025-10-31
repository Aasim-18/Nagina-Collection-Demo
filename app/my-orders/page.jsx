"use client";
import React, { useEffect, useState } from "react";
import { assets, orderDummyData } from "@/assets/assets";
import Image from "next/image";
import { useAppContext } from "@/context/AppContext";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Loading from "@/components/Loading";

const MyOrders = () => {
  const { currency } = useAppContext();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    setOrders(orderDummyData);
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // ✅ Calculate Total Amount
  const totalAmount = orders.reduce((acc, order) => acc + order.amount, 0);

  return (
    <>
      <Navbar />

      <div className="flex flex-col justify-between px-4 md:px-16 lg:px-32 py-6 min-h-screen">
        <div className="space-y-5 pb-24 md:pb-0">
          <h2 className="text-lg font-bold mt-6 text-pink-700">
            My Orders 💝
          </h2>

          {loading ? (
            <Loading />
          ) : (
            <div className="max-w-5xl border-t border-gray-200 text-sm space-y-4">
              {orders.map((order, index) => (
                <div
                  key={index}
                  className="bg-white backdrop-blur-md border border-pink-200/40 shadow-sm hover:shadow-md transition rounded-xl p-5 flex flex-col md:flex-row gap-5 justify-between"
                >
                  <div className="flex flex-1 gap-5 max-w-80">
                    <Image
                      className="w-16 h-16 object-cover rounded-md"
                      src={assets.box_icon}
                      alt="box_icon"
                    />
                    <p className="flex flex-col gap-2">
                      <span className="font-semibold text-base text-gray-800">
                        {order.items.map((item) => `${item.product.name} x${item.quantity}`).join(", ")}
                      </span>
                      <span className="text-gray-500">Items: {order.items.length}</span>
                    </p>
                  </div>

                  <div className="text-gray-600 text-sm">
                    <p>
                      <span className="font-semibold">{order.address.fullName}</span><br />
                      {order.address.area}<br />
                      {order.address.city}, {order.address.state}<br />
                      {order.address.phoneNumber}
                    </p>
                  </div>

                  <p className="font-semibold my-auto text-pink-600">
                    {currency}{order.amount}
                  </p>

                  <div className="text-gray-600">
                    <p className="flex flex-col gap-1">
                      <span>Method: COD</span>
                      <span>Date: {new Date(order.date).toLocaleDateString()}</span>
                      <span className="text-yellow-600 font-medium">Payment: Pending</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ✅ Total Amount Bar */}
      <div className="fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-lg shadow-lg border-t border-pink-200 px-6 py-4 md:w-auto md:right-10 md:bottom-10 md:rounded-2xl md:px-8 md:py-6 transition">
        <div className="flex items-center justify-between gap-3">
          <p className="font-semibold text-gray-800 text-lg">
            Total: <span className="text-pink-600">{currency}{totalAmount.toFixed(2)}</span>
          </p>
          <button className="bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white px-6 py-2 rounded-full font-semibold shadow hover:opacity-90 transition">
            Pay Total Amount
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default MyOrders;
