import { ExperienceView } from "@/components/views/views";
import { staticPageMetadata } from "@/lib/content/seo";

export const metadata = staticPageMetadata("sv", "/experience");

export default function Page() {
  return <ExperienceView locale="sv" />;
}
