import React from 'react';

const Hero = () => {
  return (
    <section className="relative bg-cover bg-center text-white" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop')" }}>
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative container mx-auto px-6 py-32 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 animate-fade-in-up">
          Find Your Perfect Pair
        </h1>
        <p className="text-lg md:text-xl mb-8 text-gray-200 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          Step up your style with our latest collection of premium footwear.
        </p>
        <a 
          href="#" 
          className="bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transform hover:scale-105 transition-all duration-300 animate-fade-in-up"
          style={{ animationDelay: '1s' }}
        >
          Shop Now
        </a>
      </div>
    </section>
  );
};

export default Hero;