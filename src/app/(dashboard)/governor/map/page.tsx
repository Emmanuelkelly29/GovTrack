import { getGovernorMapData } from "@/lib/server-data";
import GovernorProjectMapClient from "@/components/map/GovernorProjectMapClient";

export default async function GovernorMapPage() {
  const projects = await getGovernorMapData();

  return <GovernorProjectMapClient projects={projects} />;
}
