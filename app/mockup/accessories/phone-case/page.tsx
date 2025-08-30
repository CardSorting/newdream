import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import PhoneCaseMockupGenerator from "@/components/mockups/PhoneCaseMockupGenerator";
import ProductNavigation from "@/components/mockups/ProductNavigation";
import { AuthButton } from "@/components/AuthButton";
import { redirect } from "next/navigation";

export default async function PhoneCaseMockupPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/auth/signin");
  }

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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Phone Case Mockups</h1>
          <p className="text-xl text-gray-600">
            Transform your artwork into stunning smartphone case designs
          </p>
        </div>
        <PhoneCaseMockupGenerator 
          userId={session.user.id || "unknown"}
          userName={session.user.name || "User"}
        />
      </div>
    </div>
  );
}
