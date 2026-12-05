import { BridgeCalculator } from "@/components/BridgeCalculator";
import { strParam } from "@/lib/params";
import { getDates, getSnapshot } from "@/lib/steward";

export default async function Bridge({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { dates } = await getDates();
  const asked = strParam((await searchParams).date);
  const date = asked && dates.includes(asked) ? asked : dates[dates.length - 1];
  const initial = await getSnapshot(date);
  return <BridgeCalculator key={date} initial={initial} />;
}
