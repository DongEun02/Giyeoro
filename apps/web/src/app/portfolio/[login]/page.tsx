import { PortfolioPage } from "../../../views/PortfolioPage";
import { getPageMetadata } from "../../../services/seo";
import { toSearchParams } from "../../../lib/searchParams";

type Props = {
  params: Promise<{ login: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};
export async function generateMetadata({ params }: Props) {
  const { login } = await params;
  return getPageMetadata(`/portfolio/${encodeURIComponent(login)}`);
}
export default async function Page({ params, searchParams }: Props) {
  const [{ login }, query] = await Promise.all([params, searchParams]);
  return <PortfolioPage login={login} statusQuery={toSearchParams(query).toString()} />;
}
