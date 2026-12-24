import { redirect } from "next/navigation";
import { toSearchParams } from "../../lib/searchParams";
export default async function Page({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = toSearchParams(await searchParams).toString();
  redirect(`/contributions${query ? `?${query}` : ""}`);
}
