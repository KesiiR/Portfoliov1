import { ProjectsView } from "@/components/views/views";
import { staticPageMetadata } from "@/lib/content/seo";

export const metadata = staticPageMetadata("en", "/projects");

export default function Page() {
  return <ProjectsView locale="en" />;
}
