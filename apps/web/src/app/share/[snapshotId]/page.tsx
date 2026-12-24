import { PortfolioPage } from "../../../views/PortfolioPage";
import { getPageMetadata } from "../../../services/seo";

type Props = { params: Promise<{ snapshotId: string }> };
export async function generateMetadata({ params }: Props) {
  const { snapshotId } = await params;
  return getPageMetadata(`/share/${encodeURIComponent(snapshotId)}`);
}
export default async function Page({ params }: Props) {
  const { snapshotId } = await params;
  return <PortfolioPage snapshot snapshotId={snapshotId} />;
}
