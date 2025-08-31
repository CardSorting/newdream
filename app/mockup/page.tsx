import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import Link from "next/link";
import { redirect } from "next/navigation";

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

export default async function MockupLandingPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/auth/signin");
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category.value}
                className="px-4 py-2 rounded-full bg-white border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-colors"
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>

        {/* Popular Products Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Popular Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {products.filter(p => p.popular).map((product) => (
              <Link
                key={product.id}
                href={product.path}
                className="group block"
              >
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200">
                  <div className={`${product.color} p-6 text-center`}>
                    <div className="text-4xl mb-2">{product.image}</div>
                    <div className="text-white text-xs font-medium">{product.category}</div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-gray-900">{product.price}</span>
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Popular</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* All Products Grid */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">All Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <Link
                key={product.id}
                href={product.path}
                className="group block"
              >
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-200 hover:-translate-y-1">
                  <div className={`${product.color} p-6 text-center`}>
                    <div className="text-3xl mb-2">{product.image}</div>
                    <div className="text-white text-xs font-medium">{product.category}</div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">{product.description}</p>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-lg font-bold text-gray-900">{product.price}</span>
                      {product.popular && (
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Popular</span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {product.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-16 bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Why Choose Our Mockup Generator?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 text-xl">🎨</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">AI-Powered</h3>
              <p className="text-gray-600 text-sm">
                Advanced AI technology transforms your artwork into realistic product mockups with professional quality.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-green-600 text-xl">⚡</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Fast & Easy</h3>
              <p className="text-gray-600 text-sm">
                Generate high-quality mockups in seconds with our streamlined interface and optimized processing.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600 text-xl">📱</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Multiple Formats</h3>
              <p className="text-gray-600 text-sm">
                Support for various aspect ratios and product categories to meet all your design needs.
              </p>
            </div>
          </div>
        </div>
      </div>
  )};