import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { getProductById, getCategoryById, getProductsByCategory } from "@/lib/product-config";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { AuthButton } from "@/components/AuthButton";

interface ProductPageProps {
  params: {
    category: string;
    product: string;
  };
}

export default async function DynamicProductPage({ params }: ProductPageProps) {
  const session = await getServerSession(authOptions);
  const resolvedParams = await params;

  // Find the product configuration
  const product = getProductById(resolvedParams.product);
  const category = getCategoryById(resolvedParams.category);
  const relatedProducts = getProductsByCategory(resolvedParams.category)
    .filter(p => p.id !== resolvedParams.product)
    .slice(0, 4);

  if (!product || !category) {
    notFound();
  }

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
            <li>
              <div className="flex items-center">
                <svg className="w-3 h-3 text-gray-400 mx-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
                <Link href={`/products/${category.id}`} className="text-gray-700 hover:text-blue-600">
                  {category.name}
                </Link>
              </div>
            </li>
            <li aria-current="page">
              <div className="flex items-center">
                <svg className="w-3 h-3 text-gray-400 mx-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
                <span className="text-gray-500">{product.name}</span>
              </div>
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <img
                src={product.image.startsWith('http') ? product.image : `https://via.placeholder.com/600x600/${product.color.replace('bg-', '')}/ffffff?text=${encodeURIComponent(product.icon)}`}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.variants && product.variants.length > 0 && (
              <div className="grid grid-cols-4 gap-2">
                {product.variants.slice(0, 4).map((variant) => (
                  <div key={variant.id} className="aspect-square bg-white rounded border border-gray-200 overflow-hidden">
                    <img
                      src={variant.image || `https://via.placeholder.com/150x150/${product.color.replace('bg-', '')}/ffffff?text=${encodeURIComponent(product.icon)}`}
                      alt={variant.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${i < Math.floor(product.rating || 0) ? 'text-yellow-400' : 'text-gray-300'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="ml-2 text-sm text-gray-600">
                    {product.rating} ({product.reviewCount} reviews)
                  </span>
                </div>
                {product.popular && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                    Popular
                  </span>
                )}
              </div>
              <div className="flex items-center space-x-2 mb-6">
                <span className="text-3xl font-bold text-gray-900">{product.price}</span>
                {product.salePrice && (
                  <>
                    <span className="text-lg text-gray-500 line-through">{product.salePrice}</span>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                      Sale
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Stock Status */}
            <div className="flex items-center space-x-2">
              {product.inStock ? (
                <>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="text-sm text-green-600">In stock ({product.stockCount} available)</span>
                </>
              ) : (
                <>
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <span className="text-sm text-red-600">Out of stock</span>
                </>
              )}
            </div>

            {/* Variants */}
            {product.variants && product.variants.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3">Options</h3>
                <div className="grid grid-cols-2 gap-2">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.id}
                      className={`p-3 border rounded-lg text-sm font-medium transition-colors ${
                        variant.inStock
                          ? 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                          : 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                      disabled={!variant.inStock}
                    >
                      {variant.name}
                      <span className="block text-xs text-gray-500 mt-1">{variant.price}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Add to Cart / Create Mockup */}
            <div className="space-y-3">
              <Link
                href={product.mockupPath}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 px-6 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 text-center block"
              >
                Create Mockup for This Product
              </Link>
              <button
                className={`w-full py-4 px-6 rounded-lg font-semibold transition-all duration-300 ${
                  product.inStock
                    ? 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
                disabled={!product.inStock}
              >
                Add to Cart
              </button>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-16">
          <div className="border-b border-gray-200">
            <nav className="flex">
              <button className="px-6 py-4 text-sm font-medium text-purple-600 border-b-2 border-purple-600 bg-purple-50">
                Description
              </button>
              <button className="px-6 py-4 text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300 border-b-2 border-transparent">
                Specifications
              </button>
              <button className="px-6 py-4 text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300 border-b-2 border-transparent">
                Reviews ({product.reviewCount})
              </button>
            </nav>
          </div>

          <div className="p-6">
            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed mb-6">{product.description}</p>

              {product.specifications && product.specifications.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {product.specifications.map((spec, index) => (
                    <div key={index} className="flex justify-between py-2 border-b border-gray-100">
                      <span className="font-medium text-gray-900">{spec.label}:</span>
                      <span className="text-gray-600">{spec.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">You might also like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  href={relatedProduct.path}
                  className="group block"
                >
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                    <div className={`${relatedProduct.color} p-6 text-center`}>
                      <div className="text-3xl mb-2">{relatedProduct.image}</div>
                      <div className="text-white text-xs font-medium">{relatedProduct.category}</div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-purple-600 transition-colors">
                        {relatedProduct.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{relatedProduct.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-gray-900">{relatedProduct.price}</span>
                        {relatedProduct.popular && (
                          <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">Popular</span>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Generate static params for all products
export async function generateStaticParams() {
  const { getAllProducts } = await import("@/lib/product-config");
  const products = getAllProducts();

  return products.map((product) => ({
    category: product.categoryId,
    product: product.id,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }: ProductPageProps) {
  const resolvedParams = await params;
  const product = getProductById(resolvedParams.product);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return {
    title: `${product.name} - ${product.category}`,
    description: product.description,
  };
}
