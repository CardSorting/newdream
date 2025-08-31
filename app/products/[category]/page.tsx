import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { getCategoryById, getProductsByCategory } from "@/lib/product-config";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { AuthButton } from "@/components/AuthButton";

interface CategoryPageProps {
  params: {
    category: string;
  };
}

export default async function DynamicCategoryPage({ params }: CategoryPageProps) {
  const session = await getServerSession(authOptions);
  const resolvedParams = await params;

  // Find the category configuration
  const category = getCategoryById(resolvedParams.category);

  if (!category) {
    notFound();
  }

  const products = getProductsByCategory(resolvedParams.category);
  const popularProducts = products.filter(p => p.popular);
  const inStockProducts = products.filter(p => p.inStock);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex mb-8" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-1 md:space-x-3">
            <li className="inline-flex items-center">
              <Link href="/products" className="text-gray-700 hover:text-blue-600">
                Products
              </Link>
            </li>
            <li aria-current="page">
              <div className="flex items-center">
                <svg className="w-3 h-3 text-gray-400 mx-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
                <span className="text-gray-500">{category.name}</span>
              </div>
            </li>
          </ol>
        </nav>

        {/* Category Header */}
        <div className={`bg-gradient-to-r ${category.color} rounded-2xl p-8 mb-12 text-white`}>
          <div className="flex items-center space-x-4 mb-4">
            <div className="text-4xl">{category.icon}</div>
            <div>
              <h1 className="text-3xl font-bold mb-2">{category.name}</h1>
              <p className="text-lg opacity-90">{category.description}</p>
            </div>
          </div>
          <div className="flex items-center space-x-6 text-sm">
            <span>{products.length} products</span>
            <span>{inStockProducts.length} in stock</span>
            {popularProducts.length > 0 && (
              <span>{popularProducts.length} popular items</span>
            )}
          </div>
        </div>

        {/* Filter & Sort */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">Showing {products.length} products</span>
            <div className="flex items-center space-x-2">
              <button className="px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded-full">All</button>
              <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-full">In Stock</button>
              <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-full">Popular</button>
              <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-full">On Sale</button>
            </div>
          </div>
          <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500">
            <option>Sort by: Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Rating</option>
            <option>Newest</option>
          </select>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {products.map((product) => (
            <Link
              key={product.id}
              href={product.path}
              className="group block"
            >
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className={`${product.color} p-6 text-center group-hover:scale-105 transition-transform duration-300`}>
                  <div className="text-4xl mb-2">{product.image}</div>
                  <div className="text-white text-xs font-medium">{product.category}</div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-purple-600 transition-colors flex-1">
                      {product.name}
                    </h3>
                    {product.popular && (
                      <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full ml-2 flex-shrink-0">
                        🔥
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>

                  {/* Rating */}
                  {product.rating && (
                    <div className="flex items-center mb-3">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`w-4 h-4 ${i < Math.floor(product.rating || 0) ? 'text-yellow-400' : 'text-gray-300'}`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="ml-1 text-xs text-gray-600">({product.reviewCount})</span>
                    </div>
                  )}

                  {/* Price */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-bold text-gray-900">{product.price}</span>
                      {product.salePrice && (
                        <span className="text-sm text-gray-500 line-through">{product.salePrice}</span>
                      )}
                    </div>
                    {product.salePrice && (
                      <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full">Sale</span>
                    )}
                  </div>

                  {/* Stock Status */}
                  <div className="flex items-center justify-between mb-4">
                    {product.inStock ? (
                      <div className="flex items-center text-green-600">
                        <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                        <span className="text-xs">In stock</span>
                      </div>
                    ) : (
                      <div className="flex items-center text-red-600">
                        <div className="w-2 h-2 bg-red-400 rounded-full mr-2"></div>
                        <span className="text-xs">Out of stock</span>
                      </div>
                    )}
                  </div>

                  {/* Create Mockup Button */}
                  <Link
                    href={product.mockupPath}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 px-4 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 text-center block text-sm"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Create Mockup
                  </Link>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Back to All Products */}
        <div className="text-center">
          <Link
            href="/products"
            className="inline-flex items-center px-6 py-3 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            View All Products
          </Link>
        </div>
      </div>
    </div>
  );
}

// Generate static params for all categories
export async function generateStaticParams() {
  const { getCategories } = await import("@/lib/product-config");
  const categories = getCategories();

  return categories.map((category) => ({
    category: category.id,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }: CategoryPageProps) {
  const resolvedParams = await params;
  const category = getCategoryById(resolvedParams.category);

  if (!category) {
    return {
      title: 'Category Not Found',
    };
  }

  return {
    title: `${category.name} - Products`,
    description: category.description,
  };
}
