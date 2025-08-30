import { getServerSession } from "next-auth/next";
import { authOptions } from "../../api/auth/[...nextauth]/route";
import PlaymatMockupGenerator from "../../../components/mockups/PlaymatMockupGenerator";
import MockupNavigation from "../../../components/mockups/MockupNavigation";
import { redirect } from "next/navigation";

export default async function PlaymatMockupPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/auth/signin");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <MockupNavigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Playmat Mockups</h1>
          <p className="text-xl text-gray-600">
            Transform your artwork into professional gaming playmat mockups
          </p>
        </div>
        <PlaymatMockupGenerator 
          userId={session.user.id || "unknown"}
          userName={session.user.name || "User"}
        />
      </div>
    </div>
  );
}
