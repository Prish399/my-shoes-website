import React from 'react';

const About = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap items-center -mx-4">
          <div className="w-full md:w-1/2 px-4 mb-8 md:mb-0">
            <img 
              src="https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?q=80&w=1928&auto=format&fit=crop" 
              alt="About Us" 
              className="rounded-lg shadow-xl"
            />
          </div>
          <div className="w-full md:w-1/2 px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">About SoleMates</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Founded in the heart of our community, SoleMates is more than just a shoe store. We're a family-owned business dedicated to providing high-quality, comfortable, and stylish footwear for everyone.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Our passion for shoes is matched only by our commitment to our customers. We believe that the right pair of shoes can make all the difference, and we're here to help you find yours. Come visit us and experience the SoleMates difference.
            </p>
            <a href="#" className="bg-blue-600 text-white font-bold py-3 px-6 rounded-full hover:bg-blue-700 transition-colors duration-300">
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;