import GovernorProjectMapClient from "@/components/map/GovernorProjectMapClient";
import { getGovernorMapData } from "@/lib/server-data";

export default async function ProjectsMapPage() {
  const projects = await getGovernorMapData();

  return <GovernorProjectMapClient projects={projects} />;
}