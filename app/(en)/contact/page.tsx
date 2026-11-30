import { ContactView } from "@/components/views/views";
import { staticPageMetadata } from "@/lib/content/seo";

export const metadata = staticPageMetadata("en", "/contact");

export default function Page() {
  return <ContactView locale="en" />;
}
