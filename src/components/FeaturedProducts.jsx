import React from 'react';

const products = [
  {
    id: 1,
    name: 'Urban Runner',
    price: '\$120',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1887&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Classic Leather',
    price: '\$95',
    image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1964&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Trail Blazer',
    price: '\$150',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1898&auto=format&fit=crop',
  },
];

const ProductCard = ({ product }) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 group">
    <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />
    <div className="p-6">
      <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
      <p className="text-gray-600 mb-4">{product.price}</p>
      <a href="#" className="inline-block bg-gray-800 text-white text-sm font-semibold py-2 px-4 rounded-lg group-hover:bg-blue-600 transition-colors duration-300">
        View Details
      </a>
    </div>
  </div>
);

const FeaturedProducts = () => {
  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Featured Products
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;