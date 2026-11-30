import { AboutView } from "@/components/views/views";
import { staticPageMetadata } from "@/lib/content/seo";

export const metadata = staticPageMetadata("en", "/about");

export default function Page() {
  return <AboutView locale="en" />;
}
