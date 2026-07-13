import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import React from 'react';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold text-[#3dff0d]">404</h1>
        <p className="mb-4 text-xl text-gray-300">Oops! Page not found</p>
        <a href="/" className="text-[#3dff0d] underline hover:text-[#2bb800] font-bold">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
