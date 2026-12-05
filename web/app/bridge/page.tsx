import { BridgeCalculator } from "@/components/BridgeCalculator";
import { DatePicker } from "@/components/DatePicker";
import { strParam } from "@/lib/params";
import { getDates, getSnapshot } from "@/lib/steward";

export default async function Bridge({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { dates, default: latest } = await getDates();
  const asked = strParam((await searchParams).date);
  const date = asked && dates.includes(asked) ? asked : latest;
  const initial = await getSnapshot(date);
  return (
    <div className="space-y-8">
      <div className="flex justify-end">
        <DatePicker action="/bridge" dates={dates} current={date} />
      </div>
      <BridgeCalculator key={date} initial={initial} />
    </div>
  );
}
