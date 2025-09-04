// src/pages/HomePage.jsx
import React from 'react';

const HomePage = () => (
    <div className="flex-1 flex items-center justify-center relative overflow-hidden">
        {/* SVG Pattern Background */}
        <svg
            className="absolute inset-0 w-full h-full object-cover opacity-40 pointer-events-none"
            width="100%"
            height="100%"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            style={{ zIndex: 0 }}
        >
            <defs>
                <pattern id="parkingPattern" width="60" height="60" patternUnits="userSpaceOnUse">
                    {/* Parking spot lines */}
                    <rect x="0" y="0" width="60" height="60" fill="#e0e7ef" />
                    <rect x="10" y="10" width="40" height="8" rx="4" fill="#93c5fd" />
                    <rect x="10" y="30" width="40" height="8" rx="4" fill="#93c5fd" />
                    {/* Parking sign */}
                    <circle cx="50" cy="50" r="7" fill="#2563eb" />
                    <text x="50" y="54" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="bold" fontFamily="Arial">P</text>
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#parkingPattern)" />
        </svg>
        {/* Foreground card */}
        <div className="relative z-10 bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-3xl w-full flex flex-col items-center">
            <h1 className="text-4xl md:text-4xl font-extrabold text-blue-700 mb-4 drop-shadow">
                Welcome to eParking Bitola
            </h1>
            <p className="text-lg md:text-xl text-blue-900 mb-8 text-center">
                Find and reserve parking spots around Bitola quickly and securely.<br />
                Save time and avoid stress!
            </p>
            {/* Parking illustration */}
            <div className="w-full flex justify-center mb-8">
                <svg
                    width="260"
                    height="90"
                    viewBox="0 0 260 90"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="max-w-full h-auto"
                >
                    {/* Parking lot base */}
                    <rect x="10" y="20" width="200" height="60" rx="15" fill="#e0e7ff" />
                    {/* Cars */}
                    <rect x="25" y="35" width="30" height="30" rx="6" fill="#3b82f6" />
                    <rect x="65" y="35" width="30" height="30" rx="6" fill="#fbbf24" />
                    <rect x="105" y="35" width="30" height="30" rx="6" fill="#10b981" />
                    <rect x="145" y="35" width="30" height="30" rx="6" fill="#f87171" />
                    {/* Parking sign */}
                    <rect x="200" y="10" width="40" height="40" rx="8" fill="#2563eb" />
                    <text x="220" y="38" textAnchor="middle" fill="white" fontSize="32" fontWeight="bold" fontFamily="Arial">
                        P
                    </text>
                </svg>
            </div>
            <div className="mt-4 flex flex-col md:flex-row gap-4 justify-center">
                <a
                    href="/register"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl shadow transition text-center"
                >
                    Get Started
                </a>
                <a
                    href="/login"
                    className="bg-white border border-blue-600 text-blue-700 font-semibold px-6 py-3 rounded-xl shadow hover:bg-blue-50 transition text-center"
                >
                    Login
                </a>
            </div>
        </div>
    </div>
);

export default HomePage;
