import React from 'react';

const FeaturedProducts = () => {
  const features = [
    { 
      title: "Free Shipping", 
      bgColor: "bg-pink-100", 
      textColor: "text-teal-600",
      image: "/f1.png"
    },
    { 
      title: "Online Order", 
      bgColor: "bg-green-100", 
      textColor: "text-teal-600",
      image: "/f2.png"
    },
    { 
      title: "Promotions", 
      bgColor: "bg-purple-100", 
      textColor: "text-teal-600",
      image: "/f4.png"
    },
    { 
      title: "Happy Sell", 
      bgColor: "bg-blue-100", 
      textColor: "text-teal-600",
      image: "/f5.png"
    },
    { 
      title: "F24/7 Support", 
      bgColor: "bg-purple-100", 
      textColor: "text-teal-600",
      image: "/f6.png"
    },
  ];

  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Feature Cards Row */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className={`${feature.bgColor} rounded-lg p-4 mb-3 overflow-hidden`}>
                <img 
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className={`${feature.textColor} font-semibold text-center text-sm`}>
                {feature.title}
              </h3>
            </div>
          ))}
        </div>

        {/* Featured Products Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Featured Products</h2>
          <p className="text-gray-600 text-lg">Summer Collection New Morden Design</p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Product Card 1 - T-Shirt */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 overflow-hidden">
            <div className="aspect-square bg-gray-50 relative overflow-hidden">
              <img 
                src= "/n4.jpg" 
                alt="Cartoon Astronaut T-shirt"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="p-6">
              <p className="text-gray-500 text-sm mb-2">adidas</p>
              <h3 className="font-bold text-lg mb-3 text-gray-800">Casual T-shirts</h3>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                  </svg>
                ))}
              </div>
              <p className="text-2xl font-bold text-gray-800">$78</p>
            </div>
          </div>

          {/* Product Card 2 - Running Shoes */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 overflow-hidden">
            <div className="aspect-square bg-gray-50 relative overflow-hidden">
              <img 
                src="/n7.jpg" 
                alt="Classic Running Shoes"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="p-6">
              <p className="text-gray-500 text-sm mb-2">nike</p>
              <h3 className="font-bold text-lg mb-3 text-gray-800">Formal Shirts</h3>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                  </svg>
                ))}
              </div>
              <p className="text-2xl font-bold text-gray-800">$95</p>
            </div>
          </div>

                    {/* Product Card 2 - Running Shoes */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 overflow-hidden">
            <div className="aspect-square bg-gray-50 relative overflow-hidden">
              <img 
                src="/n6.jpg" 
                alt="Classic Running Shoes"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="p-6">
              <p className="text-gray-500 text-sm mb-2">nike</p>
              <h3 className="font-bold text-lg mb-3 text-gray-800">Dress Pants</h3>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                  </svg>
                ))}
              </div>
              <p className="text-2xl font-bold text-gray-800">$95</p>
            </div>
          </div>


          {/* Product Card 3 - Casual Hoodie */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 overflow-hidden">
            <div className="aspect-square bg-gray-50 relative overflow-hidden">
              <img 
                src="/fa6.jpg" 
                alt="Sport Casual Wear"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="p-6">
              <p className="text-gray-500 text-sm mb-2">puma</p>
              <h3 className="font-bold text-lg mb-3 text-gray-800">Sport Casual Hoodie</h3>
              <div className="flex mb-4">
                {[...Array(4)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                  </svg>
                ))}
                <svg className="w-4 h-4 text-gray-300 fill-current" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                </svg>
              </div>
              <p className="text-2xl font-bold text-gray-800">$62</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;