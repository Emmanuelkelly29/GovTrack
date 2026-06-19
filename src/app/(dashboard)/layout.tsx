import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen bg-[#050D1B]">
      {/* Sidebar */}
      <Sidebar
        role={(session.user as any).role}
        userName={session.user.name || "GovTrack User"}
        userEmail={session.user.email || ""}
      />

      {/* Main content */}
      <main className="flex-1 ml-64 min-h-screen overflow-x-hidden transition-all duration-300">
        {children}
      </main>
    </div>
  );
}
