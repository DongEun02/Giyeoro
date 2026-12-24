import { PrivacyPage } from "../../views/PrivacyPage";
import { getPageMetadata } from "../../services/seo";
export const metadata = getPageMetadata("/privacy");
export default function Page() { return <PrivacyPage />; }
