import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { getProductById, getCategoryById } from "@/lib/mockup-config";
import { notFound, redirect } from "next/navigation";
import { AuthButton } from "@/components/AuthButton";
import ProductNavigation from "@/components/mockups/ProductNavigation";

// Dynamic import for all mockup generators
const generators = {
  PhoneCaseMockupGenerator: () => import("@/components/mockups/PhoneCaseMockupGenerator"),
  MugMockupGenerator: () => import("@/components/mockups/MugMockupGenerator"),
  MagnetMockupGenerator: () => import("@/components/mockups/MagnetMockupGenerator"),
  CoasterMockupGenerator: () => import("@/components/mockups/CoasterMockupGenerator"),
  ToteBagMockupGenerator: () => import("@/components/mockups/ToteBagMockupGenerator"),
  NotebookMockupGenerator: () => import("@/components/mockups/NotebookMockupGenerator"),
  PinbackButtonMockupGenerator: () => import("@/components/mockups/PinbackButtonMockupGenerator"),
  TShirtMockupGenerator: () => import("@/components/mockups/TShirtMockupGenerator"),
  HoodieMockupGenerator: () => import("@/components/mockups/HoodieMockupGenerator"),
  SweatshirtMockupGenerator: () => import("@/components/mockups/SweatshirtMockupGenerator"),
  PosterMockupGenerator: () => import("@/components/mockups/PosterMockupGenerator"),
  StickerMockupGenerator: () => import("@/components/mockups/StickerMockupGenerator"),
  BusinessCardMockupGenerator: () => import("@/components/mockups/BusinessCardMockupGenerator"),
  GamingPlaymatMockupGenerator: () => import("@/components/mockups/GamingPlaymatMockupGenerator"),
};

interface ProductPageProps {
  params: {
    category: string;
    product: string;
  };
}

export default async function DynamicProductPage({ params }: ProductPageProps) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/auth/signin");
  }

  // Find the product configuration
  const product = getProductById(params.product);
  const category = getCategoryById(params.category);

  if (!product || !category) {
    notFound();
  }

  // Dynamically import the correct generator component
  const GeneratorComponent = (await generators[product.component as keyof typeof generators]()).default;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Site Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-2xl font-bold text-gray-900">AI Image Generator</h1>
            <AuthButton />
          </div>
        </div>
      </header>

      <ProductNavigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name} Mockups</h1>
          <p className="text-xl text-gray-600">
            {product.description}
          </p>
        </div>
        <GeneratorComponent
          userId={session.user.id || "unknown"}
          userName={session.user.name || "User"}
        />
      </div>
    </div>
  );
}

// Generate static params for all products
export async function generateStaticParams() {
  const { getAllProducts } = await import("@/lib/mockup-config");
  const products = getAllProducts();

  return products.map((product) => ({
    category: product.categoryId,
    product: product.id,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }: ProductPageProps) {
  const product = getProductById(params.product);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return {
    title: `${product.name} Mockup Generator`,
    description: product.description,
  };
}
