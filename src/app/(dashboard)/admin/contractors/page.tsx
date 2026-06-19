import AdminContractorsClient from "@/components/admin/AdminContractorsClient";
import { getContractorsData } from "@/lib/server-data";

export default async function AdminContractorsPage() {
  const contractors = await getContractorsData();

  return <AdminContractorsClient contractors={contractors} />;
}
