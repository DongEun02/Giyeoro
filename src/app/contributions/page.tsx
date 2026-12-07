import { WorkspacePage } from "../../views/WorkspacePage";
import { getPageMetadata } from "../../services/seo";
export const metadata = getPageMetadata("/contributions");
export default function Page() { return <WorkspacePage />; }
