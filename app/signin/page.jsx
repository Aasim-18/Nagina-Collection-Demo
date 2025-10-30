"use client";

// We'll use lucide-react for icons, just like in the inspiration image.
// Make sure to install it: npm install lucide-react
import { User, Lock, Sparkles, Heart } from 'lucide-react';

/**
 * A Next.js page component for user sign-in.
 * This should be placed in a directory like `app/signin/page.jsx`
 *
 * It features a two-column layout on larger screens, inspired by the provided image:
 * 1. The left column contains the sign-in form.
 * 2. The right column contains a thematic image, which is hidden on mobile for a focused experience.
 */
export default function SignInPage() {
  return (
    // Main container with a soft gradient background
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-yellow-50 flex items-center justify-center p-4 font-sans">
      
      {/* Main card: rounded, shadowed, and overflows hidden for clean corners */}
      <div className="flex w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden my-8">
        
        {/* Left Column: Form Content */}
        <div className="w-full lg:w-1/2 p-8 sm:p-12">
          
          {/* Logo */}
          <div className="flex items-center mb-6">
            <Sparkles className="text-pink-500 w-8 h-8 mr-2" />
            <h1 className="text-3xl font-bold text-gray-800">QuickCart</h1>
          </div>

          {/* Headline & Sub-headline */}
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Welcome Back, Gorgeous! ✨</h2>
          <p className="text-gray-600 mb-8">Sign in to access your fashion paradise ❤️</p>

          {/* Sign-In Form */}
          <form className="space-y-6">
            
            {/* Username Input */}
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">Username</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5" aria-hidden="true">
                  <User className="w-5 h-5 text-gray-400" />
                </span>
                <input
                  type="text"
                  id="username"
                  name="username"
                  placeholder="your-username"
                  required
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-300 focus:border-pink-500 outline-none transition duration-200"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                <a href="#" className="text-sm text-pink-600 hover:underline">Forgot password?</a>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5" aria-hidden="true">
                  <Lock className="w-5 h-5 text-gray-400" />
                </span>
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="8+ characters"
                  required
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-300 focus:border-pink-500 outline-none transition duration-200"
                />
              </div>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              className="w-full bg-pink-500 text-white py-3 rounded-lg font-semibold text-lg flex items-center justify-center shadow-lg hover:bg-pink-600 transition duration-300 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2"
            >
              Sign In
              <Heart className="w-5 h-5 ml-2 fill-white" />
            </button>
          </form>

          {/* Footer Link to Sign Up */}
          <p className="text-center text-gray-600 mt-8">
            Don't have an account?{' '}
            <a href="/signup" className="text-pink-600 font-semibold hover:underline">
              Sign up
            </a>
          </p>
        </div>

        {/* Right Column: Image */}
        {/* This column is hidden on screens smaller than 'lg' (1024px) */}
        <div className="hidden lg:block lg:w-1/2 relative">
          <img
            // Using a placeholder that matches the theme of the original image
            src="https://res.cloudinary.com/ds8908v8l/image/upload/v1761819047/unnamed_yjw4vo.jpg"
            alt="Fashion Model in a green dress"
            className="w-full h-full object-cover"
            onError={(e) => { e.currentTarget.src = 'https://placehold.co/800x1000/cccccc/333333?text=Image+Not+Found'; }}
          />
          {/* Replicating the "Be Stylish. Be You." banner from the image */}
          <div className="absolute bottom-10 left-10 bg-white/90 backdrop-blur-sm p-4 rounded-lg shadow-lg">
            <p className="text-lg font-semibold text-gray-800">Be Stylish. Be You.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
