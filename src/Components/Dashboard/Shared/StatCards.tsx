import { LucideIcon } from "lucide-react";

export interface StatCard {
  label: string;
  value: string;
  hint?: string;
  icon: LucideIcon;
}

const StatCards = ({ cards }: { cards: StatCard[] }) => (
  <div className={`grid grid-cols-1 gap-4 ${cards.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2 xl:grid-cols-4"}`}>
    {cards.map(({ label, value, hint, icon: Icon }) => (
      <div key={label} className="bg-white rounded-xl border border-border p-5 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-secondbase-color">{label}</p>
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-third-color/12 text-third-color">
            <Icon className="size-4.5" />
          </span>
        </div>
        <p className="text-2xl lg:text-3xl font-bold text-base-color mt-2">{value}</p>
        {hint && <p className="text-xs text-secondbase-color mt-1">{hint}</p>}
      </div>
    ))}
  </div>
);

export default StatCards;
