import ProjectsClient from "@/components/projects/ProjectsClient";
import { getProjectsData } from "@/lib/server-data";

export default async function ProjectsPage() {
  const projects = await getProjectsData();

  return <ProjectsClient projects={projects} />;
}
