import { ExperiencePackage, IExperienceQuote } from "@/types";
import { money } from "@/utils/money";

const Line = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-center justify-between gap-4 text-sm">
    <span className="text-secondbase-color">{label}</span>
    <span className="text-base-color tabular-nums">{value}</span>
  </div>
);

const QuoteLines = ({ pkg, quote }: { pkg: ExperiencePackage; quote: IExperienceQuote }) => (
  <div className="rounded-lg border border-border p-4 space-y-2">
    {pkg === "gkde" && <Line label="Dining days" value={String(quote.units)} />}
    {quote.discount > 0 && (
      <>
        <Line label="Price before discount" value={money(quote.base + quote.discount)} />
        <Line label="Soft opening discount" value={`−${money(quote.discount)}`} />
      </>
    )}
    <Line label="Guests" value={money(quote.base)} />
    {quote.fridayFee > 0 && <Line label="Shabbat dinner supplement" value={money(quote.fridayFee)} />}
    {quote.lateFee > 0 && <Line label="Last-minute supplement" value={money(quote.lateFee)} />}
    <div className="flex items-center justify-between gap-4 border-t border-border pt-3 font-semibold text-base-color">
      <span>Total (USD)</span>
      <span className="text-lg tabular-nums">{money(quote.total)}</span>
    </div>
  </div>
);

export default QuoteLines;
