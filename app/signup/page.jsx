
"use client";

import React, { useState } from "react";
import { User, Lock, Mail, Sparkles } from "lucide-react";



export default function SignupPage() {
  // form state
  const [fullName, setFullName] = useState("");
  const [number, setNumber] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");

  // otp flow state
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSendingOtp, setIsSendingOtp] = useState(false);

  // lightweight client-side validation
  const validateNumber = (num) => {
    // allow only digits and optional +, length between 8-15
    const cleaned = (num || "").toString().replace(/[^0-9+]/g, "");
    return cleaned.length >= 8 && cleaned.length <= 15;
  };

  const sendOTP = async () => {
    if (!number) return alert("Please enter your WhatsApp number first.");
    if (!validateNumber(number)) return alert("Enter a valid phone number (8-15 digits).");

    try {
      setIsSendingOtp(true);
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ number }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setOtpSent(true);
        alert("OTP sent to your number ✨");
      } else {
        alert(data.message || "Failed to send OTP. Try again later.");
      }
    } catch (err) {
      console.error("sendOTP error:", err);
      alert("Network error while sending OTP.");
    } finally {
      setIsSendingOtp(false);
    }
  };

  const verifyOTP = async () => {
    if (!otp) return alert("Please enter the OTP.");

    try {
      setIsVerifying(true);
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ number, otp }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        alert("Number verified ✅");
      } else {
        alert(data.message || "OTP verification failed.");
      }
    } catch (err) {
      console.error("verifyOTP error:", err);
      alert("Network error while verifying OTP.");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // basic validation before calling signup
    if (!fullName || !number || !password || !username) {
      return alert("Please fill in all fields.");
    }
    if (password.length < 8) return alert("Password must be at least 8 characters.");
    if (!validateNumber(number)) return alert("Enter a valid phone number.");

    try {
      const res = await fetch("/api/users/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, number, password, username }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        alert("Welcome to QuickCart 💕");
        // clear form
        setFullName("");
        setNumber("");
        setPassword("");
        setUsername("");
        setOtp("");
        setOtpSent(false);
      } else {
        alert(data.message || "Signup failed. Please try again.");
      }
    } catch (err) {
      console.error("signup error:", err);
      alert("Network error during signup.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EBC6FF] via-[#FFE8F4] to-[#FFF5DA] flex items-center justify-center p-4 font-sans">
      <div className="bg-white/90 backdrop-blur-xl w-full max-w-4xl shadow-2xl rounded-3xl overflow-hidden flex flex-col md:flex-row">
        {/* Left: Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12">
          <div className="flex items-center gap-2 mb-6">
            {/* icons may be undefined if lucide-react is absent; guard just in case */}
            {Sparkles ? <Sparkles className="text-pink-500 w-6 h-6" /> : null}
            <h1 className="text-3xl font-extrabold text-pink-600">QuickCart</h1>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-2">Hey Gorgeous ✨</h2>
          <p className="text-gray-600 mb-6 text-sm">Create your fashion paradise account 💝</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              {User ? <User className="absolute left-3 top-1/2 -translate-y-1/2 text-pink-400" size={20} /> : null}
              <input
                aria-label="Full Name"
                className="w-full bg-white/60 border border-pink-200 focus:ring-2 focus:ring-pink-300 rounded-lg p-3 pl-10"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>

            {/* Number + OTP */}
            <div className="relative flex gap-2">
              <div className="relative flex-1">
                {Mail ? <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-pink-400" size={20} /> : null}
                <input
                  type="tel"
                  inputMode="tel"
                  aria-label="WhatsApp Number"
                  placeholder="WhatsApp Number"
                  value={number}
                  onChange={(e) => setNumber(e.target.value)}
                  className="w-full bg-white/60 border border-pink-200 focus:ring-2 focus:ring-pink-300 rounded-lg p-3 pl-10"
                />
              </div>

              <button
                type="button"
                onClick={sendOTP}
                disabled={isSendingOtp}
                className={`px-4 ${isSendingOtp ? "bg-pink-300" : "bg-pink-500 hover:bg-pink-600"} text-white rounded-lg text-sm`}
              >{isSendingOtp ? 'Sending...' : 'Verify'}</button>
            </div>

            {/* OTP Box */}
            {otpSent && (
              <div className="flex gap-2">
                <input
                  type="text"
                  aria-label="OTP"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="flex-1 bg-white/60 border border-pink-200 focus:ring-2 focus:ring-pink-300 rounded-lg p-3"
                />
                <button
                  type="button"
                  onClick={verifyOTP}
                  disabled={isVerifying}
                  className={`px-4 ${isVerifying ? 'bg-green-300' : 'bg-green-500 hover:bg-green-600'} text-white rounded-lg text-sm`}
                >{isVerifying ? 'Verifying...' : 'Submit'}</button>
              </div>
            )}

            <div className="relative">
              {Lock ? <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-pink-400" size={20} /> : null}
              <input
                type="password"
                aria-label="Password"
                placeholder="Password (8+ characters)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/60 border border-pink-200 focus:ring-2 focus:ring-pink-300 rounded-lg p-3 pl-10"
              />
            </div>

            <div className="relative">
              {User ? <User className="absolute left-3 top-1/2 -translate-y-1/2 text-pink-400" size={20} /> : null}
              <input
                type="text"
                aria-label="Username"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-white/60 border border-pink-200 focus:ring-2 focus:ring-pink-300 rounded-lg p-3 pl-10"
              />
            </div>

            <button type="submit" className="w-full bg-[#DC143C] text-white hover:bg-[#B01031] rounded-xl py-3 font-bold shadow-lg">
              Create Account 💗
            </button>
          </form>

          {/* small note */}
          <p className="mt-4 text-xs text-gray-500">By creating an account you agree to our Terms & Privacy.</p>
           <span className="text-gray-600">Already have an account? </span>
              <a href="/signin" className="font-semibold text-pink-600 hover:underline">
                Sign In
              </a>
        </div>

        {/* Right: visual */}
        <div className="hidden md:flex w-1/2 relative">
          <img
            src="https://res.cloudinary.com/ds8908v8l/image/upload/v1761817519/WhatsApp_Image_2025-10-30_at_15.13.58_eaf9116b_dgk2ha.jpg"
            alt="fashion"
            className="object-cover w-full h-full"
            onError={(e) => {
              // fallback in case image fails
              e.currentTarget.src = 'https://placehold.co/800x1200/fceded/883e4f?text=Style+Awaits';
            }}
          />

          <div className="absolute bottom-6 left-6 bg-white/80 backdrop-blur-lg p-4 rounded-xl shadow-xl text-pink-600 font-semibold text-sm">
            🌸 Be Stylish. Be You.
          </div>
        </div>
      </div>
    </div>
  );
}
