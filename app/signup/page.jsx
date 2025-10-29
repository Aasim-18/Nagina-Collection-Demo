"use client"; 

import React, { useState } from 'react';

import { User, Mail, Lock, ShoppingBag } from 'lucide-react';


export default function SignupPage() {
  
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  
  const [imgSrc, setImgSrc] = useState(
    'https://placehold.co/600x900/fceded/883e4f?text=Find+Your+Style'
  );

 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
  
    // Connecting Backend
    try {
      const res = await fetch("/api/users/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Signup successful!");
        console.log("User:", data);
        // Optionally redirect after signup:
        // window.location.href = "/signin";
      } else {
        alert(data.message || "Signup failed!");
      }
    } catch (error) {
      console.error("Error during signup:", error);
      alert("Something went wrong. Please try again!");
    }



   
    if (!fullName || !email || !password || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    
    console.log('Form Submitted:', { fullName, email, password });
    
    
    setSuccess('Account created successfully! Welcome!');
    setFullName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
  };

     

  
  return (
    <div className="font-sans text-gray-800">
      {/* This is a simple, custom modal for alerts.
        We avoid using window.alert() or window.confirm().
      */}
      {(error || success) && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm z-40 flex items-center justify-center"
          onClick={() => { setError(''); setSuccess(''); }}
        >
          <div 
            className={`bg-white p-6 rounded-2xl shadow-xl w-11/12 max-w-sm text-center ${error ? 'border-t-4 border-red-500' : 'border-t-4 border-pink-500'}`}
            onClick={(e) => e.stopPropagation()} // Prevent closing on modal click
          >
            <h3 className={`text-xl font-bold mb-4 ${error ? 'text-red-600' : 'text-pink-600'}`}>
              {error ? 'Oops!' : 'Welcome!'}
            </h3>
            <p className="text-gray-700 mb-6">{error || success}</p>
            <button
              onClick={() => { setError(''); setSuccess(''); }}
              className={`w-full px-4 py-2 rounded-lg font-semibold text-white transition-colors duration-300 ${error ? 'bg-red-500 hover:bg-red-600' : 'bg-pink-500 hover:bg-pink-600'}`}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Main container */}
      <div className="flex items-center justify-center min-h-screen bg-pink-50 p-4">
        <div className="relative flex flex-col m-6 space-y-8 bg-white shadow-2xl rounded-2xl md:flex-row md:space-y-0 w-full max-w-5xl overflow-hidden">
          
          {/* Left Side (Form) */}
          <div className="w-full md:w-1/2 p-8 sm:p-12">
            {/* Header */}
            <div className="flex items-center space-x-2 mb-6">
              <ShoppingBag className="w-8 h-8 text-pink-600" />
              <h1 className="text-3xl font-bold text-pink-900">Quick Cart</h1>
            </div>
            <h2 className="font-bold text-3xl md:text-4xl text-gray-800 mb-2">Create Your Account</h2>
            <p className="text-sm md:text-base text-gray-600 mb-8">
              Join us to unlock exclusive styles & offers!
            </p>

            {/* Signup Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Full Name Input */}
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <User size={20} />
                </span>
                <input
                  type="text"
                  placeholder="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:bg-white transition"
                />
              </div>

              {/* Email Input */}
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <Mail size={20} />
                </span>
                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:bg-white transition"
                />
              </div>

              {/* Password Input */}
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <Lock size={20} />
                </span>
                <input
                  type="password"
                  placeholder="Password (8+ characters)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:bg-white transition"
                />
              </div>

              {/* Confirm Password Input */}
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <Lock size={20} />
                </span>
                <input
                  type="password"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:bg-white transition"
                />
              </div>

              {/* Submit Button */}
              <button 
                 
                type="submit"
                className="w-full bg-pink-600 text-white font-bold py-3 px-6 rounded-lg shadow-md hover:bg-pink-700 transition-all duration-300 ease-in-out transform hover:-translate-y-0.5"
              >
                Sign Up
              </button>
            </form>

            {/* Divider */}
            <div className="relative flex items-center justify-center w-full my-8">
              <div className="flex-grow border-t border-gray-200"></div>
              <span className="flex-shrink mx-4 text-xs font-semibold text-gray-400">
                OR
              </span>
              <div className="flex-grow border-t border-gray-200"></div>
            </div>

            {/* Social Login Button */}
            <button className="w-full flex items-center justify-center py-3 px-6 border border-gray-300 rounded-lg bg-white text-gray-700 font-semibold hover:bg-gray-50 transition-colors duration-300">
              <svg
                className="w-5 h-5 mr-3"
                viewBox="0 0 48 48"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill="#FFC107"
                  d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
                />
                <path
                  fill="#FF3D00"
                  d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691z"
                />
                <path
                  fill="#4CAF50"
                  d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
                />
                <path
                  fill="#1976D2"
                  d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C39.756 34.976 42.448 30.281 43.611 25.083V20.083z"
                />
              </svg>
              Sign Up with Google
            </button>

            {/* Sign In Link */}
            <div className="mt-8 text-center text-sm">
              <span className="text-gray-600">Already have an account? </span>
              <a href="/signin" className="font-semibold text-pink-600 hover:underline">
                Sign In
              </a>
            </div>
          </div>

          {/* Right Side (Image) */}
          <div className="relative w-full md:w-1/2 hidden md:block">
            {/*
              We are now using a standard <img> tag to resolve the 'next/image' compilation error.
              In a real Next.js project, you would use the <Image> component as before.
            */}
            <img
              src={imgSrc}
              alt="Stylish fashion items"
              className="object-cover w-full h-full"
              onError={() => {
                setImgSrc(
                  'https://placehold.co/600x900/fceded/883e4f?text=Style+Awaits'
                );
              }}
            />
            {/* Overlay text */}
            <div className="absolute bottom-10 left-10 right-10 p-6 bg-white bg-opacity-70 backdrop-blur-sm rounded-lg shadow-lg">
              <h3 className="text-3xl font-bold text-pink-900 mb-2">
                Discover Weekly Drops
              </h3>
              <p className="text-gray-700">
                Sign up to get first access to our newest collections and exclusive sales.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
