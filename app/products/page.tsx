import Link from "next/link";
import { getAllProducts, getAllCategories } from "@/lib/products";

export default async function ProductsPage() {
  const products = await getAllProducts();
  const categories = await getAllCategories();
  const popularProducts = products.filter(p => p.popular);
  const saleProducts = products.filter(p => p.salePrice);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Filter */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Browse Product Types</h2>
            <p className="text-lg text-gray-600">Discover the wide variety of products you can create custom design here</p>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category: { id: string; name: string; path: string }) => (
              <Link
                key={category.id}
                href={category.path}
                className="px-6 py-3 rounded-full bg-white border border-gray-200 text-sm font-medium text-gray-700 shadow-sm hover:shadow-md transition-all hover:border-purple-200 hover:bg-purple-50"
              >
                {category.name}
              </Link>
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
            {popularProducts.map((product) => (
              <div key={product.id} className="group block">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className={`${product.color} p-6 text-center group-hover:scale-105 transition-transform duration-300 relative overflow-hidden`}>
                    {product.image && product.image.startsWith('http') ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-16 object-cover rounded mb-2"
                      />
                    ) : (
                      <div className="text-4xl mb-2">{product.icon}</div>
                    )}
                    <div className="text-white text-xs font-medium">{product.category.name}</div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors text-lg">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">{product.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
                      <span className="text-xs bg-purple-100 text-purple-800 px-3 py-1 rounded-full font-medium">Popular</span>
                    </div>
                    <Link
                      href={product.mockupPath}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 text-center block"
                    >
                      Create Custom Design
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
                  <div className={`${product.color} p-6 text-center relative overflow-hidden`}>
                    {product.image && product.image.startsWith('http') ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-16 object-cover rounded mb-2"
                      />
                    ) : (
                      <div className="text-3xl mb-2">{product.icon}</div>
                    )}
                    <div className="text-white text-xs font-medium">{product.category.name}</div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-purple-600 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">{product.description}</p>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</span>
                      {product.popular && (
                        <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">Popular</span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {product.tags.map((tag) => (
                        <span
                          key={tag.id}
                          className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                        >
                          {tag.name}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={product.mockupPath}
                      className="w-full bg-gray-100 text-gray-700 py-2 px-3 rounded-lg font-medium hover:bg-purple-100 hover:text-purple-700 transition-all duration-300 text-center block text-sm"
                    >
                      Create Custom Design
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
