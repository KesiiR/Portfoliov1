import { HomeView } from "@/components/views/views";
import { staticPageMetadata } from "@/lib/content/seo";

export const metadata = staticPageMetadata("sv", "/");

export default function Page() {
  return <HomeView locale="sv" />;
}
