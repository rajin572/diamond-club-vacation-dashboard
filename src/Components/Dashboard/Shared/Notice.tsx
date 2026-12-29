import { AlertTriangle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface NoticeProps {
  tone?: "warning" | "info";
  title: string;
  children?: React.ReactNode;
}

const Notice = ({ tone = "info", title, children }: NoticeProps) => {
  const Icon = tone === "warning" ? AlertTriangle : Info;
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-xl border p-4",
        tone === "warning" ? "border-amber-300 bg-amber-50" : "border-border bg-white"
      )}
    >
      <Icon className={cn("size-5 shrink-0 mt-0.5", tone === "warning" ? "text-amber-700" : "text-third-color")} />
      <div>
        <p className="text-sm font-semibold text-base-color">{title}</p>
        {children && <div className="text-sm text-secondbase-color mt-0.5">{children}</div>}
      </div>
    </div>
  );
};

export default Notice;
