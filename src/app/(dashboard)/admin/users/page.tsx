import AdminUsersClient from "@/components/admin/AdminUsersClient";
import { getUsersData } from "@/lib/server-data";

export default async function AdminUsersPage() {
  const users = await getUsersData();

  return <AdminUsersClient users={users} />;
}
