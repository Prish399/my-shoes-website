import React, { useState } from 'react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-gray-900">
            <a href="#">SoleMates</a>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">Home</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">Shop</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">About Us</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">Contact</a>
          </div>
          <div className="flex items-center">
             <a href="#" className="text-gray-600 hover:text-blue-600 relative p-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">3</span>
            </a>
            <div className="md:hidden">
              <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-blue-600 focus:outline-none">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
        {isOpen && (
          <div className="md:hidden mt-4">
            <a href="#" className="block py-2 px-4 text-sm text-gray-600 hover:bg-gray-100 rounded">Home</a>
            <a href="#" className="block py-2 px-4 text-sm text-gray-600 hover:bg-gray-100 rounded">Shop</a>
            <a href="#" className="block py-2 px-4 text-sm text-gray-600 hover:bg-gray-100 rounded">About Us</a>
            <a href="#" className="block py-2 px-4 text-sm text-gray-600 hover:bg-gray-100 rounded">Contact</a>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;