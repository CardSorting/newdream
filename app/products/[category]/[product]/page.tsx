import { getProductBySlug, getCategoryBySlug, getProductsByCategorySlug } from "@/lib/products";
import { notFound } from "next/navigation";
import Link from "next/link";
import ProductInteractive from "@/components/ProductInteractive";

interface ProductPageProps {
  params: Promise<{
    category: string;
    product: string;
  }>;
}

export default async function DynamicProductPage({ params }: ProductPageProps) {
  const resolvedParams = await params;

  // Find the product from database
  const product = await getProductBySlug(resolvedParams.product);
  const category = await getCategoryBySlug(resolvedParams.category);
  const relatedProducts = await getProductsByCategorySlug(resolvedParams.category, resolvedParams.product);

  if (!product || !category) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
                <span className="text-3xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
                {product.salePrice && (
                  <>
                    <span className="text-lg text-gray-500 line-through">${product.salePrice.toFixed(2)}</span>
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

            {/* Interactive Components */}
            <ProductInteractive
              variants={product.variants?.map(variant => ({
                ...variant,
                price: variant.price.toNumber()
              }))}
              inStock={product.inStock}
              mockupPath={product.mockupPath}
              description={product.description}
              specifications={product.specifications}
              reviewCount={product.reviewCount}
              productColor={product.color}
              productIcon={product.icon}
            />

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span
                  key={tag.id}
                  className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                >
                  {tag.name}
                </span>
              ))}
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
                  href={`/products/${relatedProduct.category.slug}/${relatedProduct.slug}`}
                  className="group block"
                >
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                    <div className={`${relatedProduct.color} p-6 text-center`}>
                      <div className="text-3xl mb-2">{relatedProduct.icon}</div>
                      <div className="text-white text-xs font-medium">{relatedProduct.category.name}</div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-purple-600 transition-colors">
                        {relatedProduct.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{relatedProduct.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-gray-900">${relatedProduct.price.toFixed(2)}</span>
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
  const { getAllProducts } = await import("@/lib/products");
  const products = await getAllProducts();

  return products.map((product) => ({
    category: product.category.slug,
    product: product.slug,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }: ProductPageProps) {
  const resolvedParams = await params;
  const product = await getProductBySlug(resolvedParams.product);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return {
    title: `${product.name} - ${product.category.name}`,
    description: product.description,
  };
}
