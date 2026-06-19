import AdminAuditClient from "@/components/admin/AdminAuditClient";
import { getAuditLogsData } from "@/lib/server-data";
export default async function AdminAuditPage() {
  const logs = await getAuditLogsData();

  return <AdminAuditClient logs={logs} />;
}
