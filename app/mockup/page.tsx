import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]/route";
import Link from "next/link";
import { redirect } from "next/navigation";

const mockupCategories = [
  {
    name: 'Accessories',
    path: '/mockup/accessories',
    description: 'Phone cases, mugs, magnets, and more',
    icon: '📱',
    color: 'bg-blue-500',
    categories: ['Phone Cases', 'Mugs', 'Magnets', 'Coasters', 'Tote Bags', 'Notebooks', 'Pinback Buttons']
  },
  {
    name: 'Apparel',
    path: '/mockup/apparel',
    description: 'T-shirts, hoodies, and clothing',
    icon: '👕',
    color: 'bg-green-500',
    categories: ['T-Shirts', 'Hoodies', 'Sweatshirts']
  },
  {
    name: 'Print',
    path: '/mockup/print',
    description: 'Posters, stickers, and prints',
    icon: '🖼️',
    color: 'bg-purple-500',
    categories: ['Posters', 'Stickers', 'Canvas Prints', 'Business Cards']
  },
  {
    name: 'Playmats',
    path: '/mockup/playmats',
    description: 'Gaming playmats and tabletop accessories',
    icon: '🎲',
    color: 'bg-orange-500',
    categories: ['Gaming Playmats', 'Tabletop Accessories']
  }
];

export default async function MockupLandingPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/auth/signin");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Product Mockup Generator</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transform your artwork into professional product mockups. Choose a category below to get started with creating stunning visualizations of your designs on real products.
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {mockupCategories.map((category) => (
            <Link
              key={category.path}
              href={category.path}
              className="group block"
            >
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
                <div className="text-center">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${category.color} text-white text-2xl mb-4 group-hover:scale-110 transition-transform duration-200`}>
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {category.description}
                  </p>
                  <div className="text-xs text-gray-500 space-y-1">
                    {category.categories.map((subCategory, index) => (
                      <div key={index} className="flex items-center justify-center">
                        <span className="w-1 h-1 bg-gray-400 rounded-full mr-2"></span>
                        {subCategory}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Features Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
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

        {/* How It Works */}
        <div className="mt-12 bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Choose Category</h3>
              <p className="text-gray-600 text-sm">
                Select the product category that best fits your design needs.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Upload Artwork</h3>
              <p className="text-gray-600 text-sm">
                Upload your artwork or design in any common image format.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Customize</h3>
              <p className="text-gray-600 text-sm">
                Add your customization prompt and select aspect ratio.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                4
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Generate & Download</h3>
              <p className="text-gray-600 text-sm">
                Generate your mockup and download the high-quality result.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
