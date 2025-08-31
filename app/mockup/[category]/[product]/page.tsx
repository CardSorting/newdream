import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { getMockupTemplateBySlug, getMockupCategoryBySlug } from "@/lib/mockups";
import { notFound, redirect } from "next/navigation";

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
  params: Promise<{
    category: string;
    product: string;
  }>;
}

export default async function DynamicProductPage({ params }: ProductPageProps) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/auth/signin");
  }

  const resolvedParams = await params;

  // Find the template from database
  const template = await getMockupTemplateBySlug(resolvedParams.product);
  const category = await getMockupCategoryBySlug(resolvedParams.category);

  if (!template || !category) {
    notFound();
  }

  // Dynamically import the correct generator component
  const GeneratorComponent = (await generators[template.component as keyof typeof generators]()).default;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{template.name} Mockups</h1>
          <p className="text-xl text-gray-600">
            {template.description}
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

// Generate static params for all templates
export async function generateStaticParams() {
  const { getAllMockupTemplates } = await import("@/lib/mockups");
  const templates = await getAllMockupTemplates();

  return templates.map((template) => ({
    category: template.category.slug,
    product: template.slug,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }: ProductPageProps) {
  const resolvedParams = await params;
  const template = await getMockupTemplateBySlug(resolvedParams.product);

  if (!template) {
    return {
      title: 'Template Not Found',
    };
  }

  return {
    title: `${template.name} Mockup Generator`,
    description: template.description,
  };
}
