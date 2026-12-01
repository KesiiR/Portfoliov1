import { ProjectsView } from "@/components/views/views";
import { staticPageMetadata } from "@/lib/content/seo";

export const metadata = staticPageMetadata("sv", "/projects");

export default function Page() {
  return <ProjectsView locale="sv" />;
}
