import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, Building2, Mail, Phone, Wallet } from "lucide-react";
import { getContractorDetailData } from "@/lib/server-data";
import { formatNaira, getStatusConfig } from "@/lib/utils";

type ContractorDetailPageProps = {
  params: {
    id: string;
  };
};

export default async function AdminContractorDetailPage({ params }: ContractorDetailPageProps) {
  const contractor = await getContractorDetailData(params.id);

  if (!contractor) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/contractors" className="inline-flex items-center gap-2 text-sm text-[#8BA3BE] hover:text-white transition-colors">
          <ChevronLeft className="w-4 h-4" /> Back to contractors
        </Link>
        <h1 className="text-2xl font-bold text-white mt-3">{contractor.companyName}</h1>
        <p className="text-[#8BA3BE] text-sm mt-1">Director: {contractor.directorName}</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 card p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
              <div className="flex items-center gap-2 text-[#8BA3BE] mb-2"><Building2 className="w-4 h-4" /> Registration</div>
              <div className="text-white font-medium">CAC: {contractor.cacNumber}</div>
              <div className="text-[#4A6580] mt-1">Status: {contractor.verificationStatus}</div>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
              <div className="flex items-center gap-2 text-[#8BA3BE] mb-2"><Mail className="w-4 h-4" /> Email</div>
              <div className="text-white font-medium">{contractor.email}</div>
              <div className="text-[#4A6580] mt-1">Phone: {contractor.phone}</div>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
              <div className="flex items-center gap-2 text-[#8BA3BE] mb-2"><Phone className="w-4 h-4" /> Address</div>
              <div className="text-white font-medium">{contractor.address}</div>
              <div className="text-[#4A6580] mt-1">Tax: {contractor.taxClearance}</div>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
              <div className="flex items-center gap-2 text-[#8BA3BE] mb-2"><Wallet className="w-4 h-4" /> Score</div>
              <div className="text-white font-medium">{contractor.performanceScore}/100</div>
              <div className="text-[#4A6580] mt-1">Projects: {contractor.projects.length}</div>
            </div>
          </div>

          <div>
            <h2 className="text-white font-semibold mb-3">Assigned Projects</h2>
            <div className="space-y-3">
              {contractor.projects.length === 0 ? (
                <div className="rounded-2xl border border-white/8 bg-white/3 p-4 text-sm text-[#8BA3BE]">No projects assigned yet.</div>
              ) : contractor.projects.map((project) => {
                const status = getStatusConfig(project.status);
                return (
                  <Link key={project.id} href={`/projects/${project.id}`} className="block rounded-2xl border border-white/8 bg-white/3 p-4 hover:bg-white/5 transition-colors">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="text-white font-medium">{project.title}</div>
                        <div className="text-xs text-[#4A6580] mt-1">{project.ministry} · {project.lga}</div>
                      </div>
                      <span className={`badge border ${status.color} ${status.bg} ${status.border}`}>{status.label}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm mt-3">
                      <span className="text-[#8BA3BE]">Progress: {project.completionPercentage}%</span>
                      <span className="text-white font-semibold">{formatNaira(project.budget, true)}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <div className="card p-6 space-y-4">
          <h2 className="text-white font-semibold">Quick Actions</h2>
          <Link href="/admin/contractors" className="btn-ghost w-full justify-center py-3">Return to contractors</Link>
          <Link href={`/admin/contractors?status=${contractor.verificationStatus === "PENDING" ? "pending" : contractor.verificationStatus === "REJECTED" ? "rejected" : "approved"}`} className="btn-ghost w-full justify-center py-3">Open similar contractors</Link>
          <Link href="/projects" className="btn-primary w-full justify-center py-3">Open all projects</Link>
        </div>
      </div>
    </div>
  );
}