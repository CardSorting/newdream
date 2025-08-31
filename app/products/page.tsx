import Link from "next/link";

const products = [
  // Accessories
  {
    id: 'phone-case',
    name: 'Phone Case',
    category: 'Accessories',
    path: '/mockup/accessories/phone-case',
    description: 'Custom phone cases for iPhone and Android',
    price: '$15.99',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=48&h=48&fit=crop&auto=format',
    color: 'bg-blue-500',
    tags: ['Phone', 'Case', 'Protection'],
    popular: true
  },
  {
    id: 'mug',
    name: 'Coffee Mug',
    category: 'Accessories',
    path: '/mockup/accessories/mug',
    description: 'Ceramic mugs with your custom design',
    price: '$12.99',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=48&h=48&fit=crop&auto=format',
    color: 'bg-orange-500',
    tags: ['Mug', 'Coffee', 'Ceramic'],
    popular: true
  },
  {
    id: 'magnet',
    name: 'Refrigerator Magnet',
    category: 'Accessories',
    path: '/mockup/accessories/magnet',
    description: 'High-quality magnetic designs',
    price: '$4.99',
    image: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=48&h=48&fit=crop&auto=format',
    color: 'bg-red-500',
    tags: ['Magnet', 'Fridge', 'Decal']
  },
  {
    id: 'coaster',
    name: 'Cork Coaster',
    category: 'Accessories',
    path: '/mockup/accessories/coasters',
    description: 'Protect surfaces with style',
    price: '$8.99',
    image: 'https://images.unsplash.com/photo-1574085733277-851d9d856a5a?w=48&h=48&fit=crop&auto=format',
    color: 'bg-amber-500',
    tags: ['Coaster', 'Cork', 'Protection']
  },
  {
    id: 'tote-bag',
    name: 'Canvas Tote Bag',
    category: 'Accessories',
    path: '/mockup/accessories/tote-bag',
    description: 'Eco-friendly shopping companion',
    price: '$18.99',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=48&h=48&fit=crop&auto=format',
    color: 'bg-green-500',
    tags: ['Tote', 'Canvas', 'Eco-friendly']
  },
  {
    id: 'notebook',
    name: 'Spiral Notebook',
    category: 'Accessories',
    path: '/mockup/accessories/notebook',
    description: 'Personalized notebooks for creativity',
    price: '$9.99',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=48&h=48&fit=crop&auto=format',
    color: 'bg-purple-500',
    tags: ['Notebook', 'Spiral', 'Paper']
  },
  {
    id: 'pinback-button',
    name: 'Pinback Button',
    category: 'Accessories',
    path: '/mockup/accessories/pinback-button',
    description: 'Collectible pin designs',
    price: '$3.99',
    image: '🖇️',
    color: 'bg-pink-500',
    tags: ['Pin', 'Button', 'Collectible']
  },
  
  // Apparel
  {
    id: 't-shirt',
    name: 'Classic T-Shirt',
    category: 'Apparel',
    path: '/mockup/apparel/t-shirt',
    description: 'Premium cotton t-shirts',
    price: '$24.99',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=48&h=48&fit=crop&auto=format',
    color: 'bg-indigo-500',
    tags: ['T-Shirt', 'Cotton', 'Casual'],
    popular: true
  },
  {
    id: 'hoodie',
    name: 'Pullover Hoodie',
    category: 'Apparel',
    path: '/mockup/apparel/hoodie',
    description: 'Comfortable fleece hoodies',
    price: '$39.99',
    image: '🧥',
    color: 'bg-gray-600',
    tags: ['Hoodie', 'Fleece', 'Warm'],
    popular: true
  },
  {
    id: 'sweatshirt',
    name: 'Crewneck Sweatshirt',
    category: 'Apparel',
    path: '/mockup/apparel/sweatshirt',
    description: 'Soft crewneck sweatshirts',
    price: '$34.99',
    image: '👔',
    color: 'bg-blue-600',
    tags: ['Sweatshirt', 'Crewneck', 'Comfortable']
  },
  
  // Print
  {
    id: 'poster',
    name: 'Wall Poster',
    category: 'Print',
    path: '/mockup/print/poster',
    description: 'High-quality wall art prints',
    price: '$19.99',
    image: '🖼️',
    color: 'bg-yellow-500',
    tags: ['Poster', 'Wall Art', 'Print'],
    popular: true
  },
  {
    id: 'sticker',
    name: 'Vinyl Sticker',
    category: 'Print',
    path: '/mockup/print/sticker',
    description: 'Durable vinyl stickers',
    price: '$5.99',
    image: '🏷️',
    color: 'bg-green-600',
    tags: ['Sticker', 'Vinyl', 'Durable']
  },
  {
    id: 'business-card',
    name: 'Business Card',
    category: 'Print',
    path: '/mockup/print/business-card',
    description: 'Professional business cards',
    price: '$29.99',
    image: '💼',
    color: 'bg-slate-600',
    tags: ['Business Card', 'Professional', 'Card Stock']
  },
  
  // Playmats
  {
    id: 'gaming-playmat',
    name: 'Gaming Playmat',
    category: 'Playmats',
    path: '/mockup/playmats/gaming',
    description: 'Custom gaming surface mats',
    price: '$44.99',
    image: '🎮',
    color: 'bg-purple-600',
    tags: ['Gaming', 'Playmat', 'Surface'],
    popular: true
  }
];

const categories = [
  { name: 'All Products', value: 'all', count: products.length },
  { name: 'Accessories', value: 'accessories', count: products.filter(p => p.category === 'Accessories').length },
  { name: 'Apparel', value: 'apparel', count: products.filter(p => p.category === 'Apparel').length },
  { name: 'Print', value: 'print', count: products.filter(p => p.category === 'Print').length },
  { name: 'Playmats', value: 'playmats', count: products.filter(p => p.category === 'Playmats').length }
];

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
                Create Mockups
              </span>
              <br />
              <span className="text-white">For Any Product</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
              Transform your AI-generated artwork into professional product mockups. 
              See how your designs look on real products before you print or sell them.
            </p>
            <Link
              href="/auth/signin"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-purple-500/25 hover:scale-105 border border-white/20"
            >
              <span>Start Creating Mockups</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Filter */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Browse Product Types</h2>
            <p className="text-lg text-gray-600">Discover the wide variety of products you can create mockups for</p>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <div
                key={category.value}
                className="px-6 py-3 rounded-full bg-white border border-gray-200 text-sm font-medium text-gray-700 shadow-sm hover:shadow-md transition-all hover:border-purple-200 hover:bg-purple-50"
              >
                {category.name} ({category.count})
              </div>
            ))}
          </div>
        </div>

        {/* Popular Products Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Most Popular Products
            </span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {products.filter(p => p.popular).map((product) => (
              <div key={product.id} className="group block">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className={`${product.color} p-6 text-center group-hover:scale-105 transition-transform duration-300`}>
                    <div className="text-4xl mb-2">{product.image}</div>
                    <div className="text-white text-xs font-medium">{product.category}</div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors text-lg">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">{product.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xl font-bold text-gray-900">{product.price}</span>
                      <span className="text-xs bg-purple-100 text-purple-800 px-3 py-1 rounded-full font-medium">Popular</span>
                    </div>
                    <Link
                      href="/auth/signin"
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 text-center block"
                    >
                      Try This Product
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* All Products Grid */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">All Available Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.id} className="group block">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className={`${product.color} p-6 text-center`}>
                    <div className="text-3xl mb-2">{product.image}</div>
                    <div className="text-white text-xs font-medium">{product.category}</div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-purple-600 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">{product.description}</p>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-lg font-bold text-gray-900">{product.price}</span>
                      {product.popular && (
                        <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">Popular</span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {product.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      href="/auth/signin"
                      className="w-full bg-gray-100 text-gray-700 py-2 px-3 rounded-lg font-medium hover:bg-purple-100 hover:text-purple-700 transition-all duration-300 text-center block text-sm"
                    >
                      Create Mockup
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-gradient-to-br from-purple-50 via-white to-pink-50 rounded-2xl border border-purple-100 p-12 mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Why Choose Our Mockup Generator?
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl flex items-center justify-center mx-auto mb-6">
                <span className="text-purple-600 text-2xl">🎨</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">AI-Powered</h3>
              <p className="text-gray-600 leading-relaxed">
                Advanced AI technology transforms your artwork into realistic product mockups with professional quality.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl flex items-center justify-center mx-auto mb-6">
                <span className="text-green-600 text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Fast & Easy</h3>
              <p className="text-gray-600 leading-relaxed">
                Generate high-quality mockups in seconds with our streamlined interface and optimized processing.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center mx-auto mb-6">
                <span className="text-blue-600 text-2xl">📱</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Multiple Formats</h3>
              <p className="text-gray-600 leading-relaxed">
                Support for various aspect ratios and product categories to meet all your design needs.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-purple-900 via-purple-800 to-pink-900 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-6">Ready to Start Creating?</h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Join thousands of creators who use our AI-powered mockup generator to bring their designs to life.
          </p>
          <Link
            href="/auth/signin"
            className="inline-flex items-center space-x-2 bg-white text-purple-900 hover:bg-gray-100 px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            <span>Sign Up & Start Creating</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
          <p className="text-sm text-purple-200 mt-4">Free to get started • No credit card required</p>
        </div>
      </div>
    </div>
  );
}