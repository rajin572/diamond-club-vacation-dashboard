import { AllImages } from "@/assets/AllImages";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  tone?: "light" | "dark";
  className?: string;
}

const BrandMark = ({ tone = "light", className }: BrandMarkProps) => (
  <div className={cn("flex items-center gap-3", className)}>
    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white p-0.5 group-data-[collapsible=icon]:size-8">
      <img src={AllImages.logo} alt="Diamond Club Vacations" className="size-full object-contain" />
    </span>
    <span className="leading-tight whitespace-nowrap font-[Georgia,serif] group-data-[collapsible=icon]:hidden">
      <span className={cn("block text-base font-bold tracking-wide", tone === "light" ? "text-white" : "text-base-color")}>
        DIAMOND CLUB
      </span>
      <span className={cn("block text-xs tracking-[0.25em]", tone === "light" ? "text-[#e4bd60]" : "text-third-color")}>
        VACATIONS
      </span>
    </span>
  </div>
);

export default BrandMark;
