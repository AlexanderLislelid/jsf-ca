import { LucideIcon } from "lucide-react";
export default function FeaturesCard({
  title,
  info,
  icon: Icon,
}: {
  title: string;
  info: string;
  icon: LucideIcon;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-gray-200 p-6 shadow-sm">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-50">
        <Icon className="text-green-600" />
      </div>
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-gray-600">{info}</p>
    </div>
  );
}
