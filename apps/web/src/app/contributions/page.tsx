import { ContributionsPage } from "../../views/contributions/ContributionsPage";
import { getPageMetadata } from "../../services/seo";
export const metadata = getPageMetadata("/contributions");
export default function Page() { return <ContributionsPage />; }
