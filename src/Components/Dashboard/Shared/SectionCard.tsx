import { cn } from "@/lib/utils";

interface SectionCardProps {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  className?: string;
  /** Set for tables, which bring their own cell padding. */
  flush?: boolean;
  children: React.ReactNode;
}

const SectionCard = ({ title, description, actions, className, flush, children }: SectionCardProps) => (
  <section className={cn("bg-white rounded-xl border border-border shadow-sm min-w-0", className)}>
    <div className="flex flex-wrap items-center justify-between gap-3 p-5 pb-4">
      <div>
        <h2 className="text-base font-semibold text-base-color">{title}</h2>
        {description && <p className="text-sm text-secondbase-color">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
    </div>
    <div className={flush ? undefined : "px-5 pb-5"}>{children}</div>
  </section>
);

export default SectionCard;
