import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { getMockupCategoryBySlug } from "@/lib/mockups";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

export default async function DynamicCategoryPage({ params }: CategoryPageProps) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/auth/signin");
  }

  const resolvedParams = await params;

  // Find the category from database
  const category = await getMockupCategoryBySlug(resolvedParams.category);

  if (!category) {
    notFound();
  }

  const templates = category.templates;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{category.name} Mockups</h1>
          <p className="text-xl text-gray-600">
            {category.description}
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {templates.map((template) => (
            <Link
              key={template.id}
              href={`/mockup/${template.category.slug}/${template.slug}`}
              className="group block"
            >
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-200 hover:-translate-y-1">
                <div className={`${template.color} p-6 text-center`}>
                  <div className="text-3xl mb-2">{template.icon}</div>
                  <div className="text-white text-xs font-medium">{template.category.name}</div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                    {template.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">{template.description}</p>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-lg font-bold text-gray-900">{template.price ? `$${template.price.toFixed(2)}` : 'Free'}</span>
                    {template.popular && (
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Popular</span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {template.tags.map((tag) => (
                      <span
                        key={tag.id}
                        className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                      >
                        {tag.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Back to All Products */}
        <div className="mt-12 text-center">
          <Link
            href="/mockup"
            className="inline-flex items-center px-6 py-3 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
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
  const { getAllMockupCategories } = await import("@/lib/mockups");
  const categories = await getAllMockupCategories();

  return categories.map((category: { slug: string }) => ({
    category: category.slug,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }: CategoryPageProps) {
  const resolvedParams = await params;
  const category = await getMockupCategoryBySlug(resolvedParams.category);

  if (!category) {
    return {
      title: 'Category Not Found',
    };
  }

  return {
    title: `${category.name} Mockup Generators`,
    description: category.description,
  };
}
