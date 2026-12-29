import { useState } from "react";
import dayjs from "dayjs";
import { toast } from "sonner";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseTabs from "@/Components/ui/CustomUi/ReuseTabs";
import { Button } from "@/Components/ui/button";
import { DateTextInput } from "@/Components/ui/CustomUi/ReuseForm/DateInput";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { Switch } from "@/Components/ui/switch";
import QuoteLines from "@/Components/Dashboard/ExperienceBookings/QuoteLines";
import Notice from "@/Components/Dashboard/Shared/Notice";
import SectionCard from "@/Components/Dashboard/Shared/SectionCard";
import { packageLabel } from "@/Components/Dashboard/Shared/labels";
import { pricingStore } from "@/data/sample/stores";
import { ExperiencePackage, IExperiencePricing, IGuestCounts, IRate, PricedGuest } from "@/types";
import { experienceQuote } from "@/utils/experienceQuote";
import { money } from "@/utils/money";
// import { useGetExperiencePricingQuery, useUpdateExperiencePricingMutation } from "@/redux/features/pricing/pricingApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

const PACKAGES: ExperiencePackage[] = ["gkde", "shabbat"];
const GUESTS: { key: PricedGuest; label: string }[] = [
  { key: "adults", label: "Adults (13+)" },
  { key: "kids", label: "Children (4 to 12)" },
  { key: "babies", label: "Young children (1 to 3)" },
];

interface NumberFieldProps {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  hideLabel?: boolean;
  min?: number;
}

const NumberField = ({ id, label, value, onChange, hideLabel, min = 0 }: NumberFieldProps) => (
  <div className="space-y-1.5">
    <Label htmlFor={id} className={hideLabel ? "sr-only" : undefined}>
      {label}
    </Label>
    <Input id={id} type="number" min={min} step="any" value={value} onChange={(e) => onChange(Math.max(min, Number(e.target.value)))} />
  </div>
);

const today = dayjs().startOf("day");
const nextFriday = today.add(((5 - today.day() + 7) % 7) + 7, "day").format("YYYY-MM-DD");

const PricingPage = () => {
  // TODO: wire to useGetExperiencePricingQuery / useUpdateExperiencePricingMutation once the endpoints exist.
  // const { data, isFetching } = useGetExperiencePricingQuery();
  // const [updatePricing] = useUpdateExperiencePricingMutation();
  const saved: IExperiencePricing = pricingStore.useItems()[0];
  const [pricing, setPricing] = useState(saved);
  const [pkg, setPkg] = useState<ExperiencePackage>("gkde");
  const [start, setStart] = useState(nextFriday);
  const [days, setDays] = useState(4);
  const [guests, setGuests] = useState<IGuestCounts>({ adults: 2, kids: 2, babies: 0, infants: 0 });

  const hasChanges = JSON.stringify(saved) !== JSON.stringify(pricing);
  const { offer } = pricing;
  const isExpired = offer.isActive && dayjs(offer.validThrough).isBefore(today);

  const setRate = (target: ExperiencePackage, guest: PricedGuest, changes: Partial<IRate>) =>
    setPricing((p) => ({
      ...p,
      rates: { ...p.rates, [target]: { ...p.rates[target], [guest]: { ...p.rates[target][guest], ...changes } } },
    }));
  const setOffer = (changes: Partial<IExperiencePricing["offer"]>) => setPricing((p) => ({ ...p, offer: { ...p.offer, ...changes } }));

  const adult = pricing.rates.shabbat.adults;
  const realPercent = adult.was > 0 ? Math.round((1 - adult.price / adult.was) * 1000) / 10 : 0;

  const handleSave = () => {
    // const res = await tryCatchWrapper(updatePricing, { body: pricing }, { toastLoadingMessage: "Saving prices..." });
    // if (!res?.success) return;
    pricingStore.update("pricing", pricing);
    toast.success("Prices saved");
  };

  const isDateValid = dayjs(start).isValid();
  const isShabbatDateWrong = pkg === "shabbat" && isDateValid && dayjs(start).day() !== 5;
  const quote = experienceQuote(
    pkg,
    start,
    dayjs(start).add(days, "day").format("YYYY-MM-DD"),
    today.format("YYYY-MM-DD"),
    guests,
    pricing
  );

  return (
    <PageWraper
      title="Pricing & Offer"
      description="Shabbat and GKDE prices of the year-round Casa Nizuc"
      actions={
        <div className="flex gap-3">
          <Button variant="outline" disabled={!hasChanges} onClick={() => setPricing(saved)}>
            Discard
          </Button>
          <Button variant="secondary" disabled={!hasChanges} onClick={handleSave}>
            Save prices
          </Button>
        </div>
      }
    >
      {offer.isActive && Math.abs(realPercent - offer.percent) > 0.5 && (
        <Notice tone="warning" title={`The website says ${offer.percent}% off, but the discount is ${realPercent}%`}>
          A Shabbat adult pays {money(adult.price)} instead of {money(adult.was)}. {offer.percent}% off {money(adult.was)} would be{" "}
          {money(adult.was * (1 - offer.percent / 100))}. Change the list price, the guest price or the percentage.
        </Notice>
      )}
      {isExpired && (
        <Notice tone="warning" title="The offer date has passed">
          Turn the offer off and set the regular guest prices.
        </Notice>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-5 items-start">
        <div className="space-y-5 min-w-0">
          {PACKAGES.map((target) => (
            <SectionCard
              key={target}
              title={target === "gkde" ? "Gourmet Kosher Dining Experience (GKDE)" : "Shabbat Experience"}
              description={target === "gkde" ? "USD per guest, per day" : "USD per guest, per package"}
            >
              <div className="grid grid-cols-[1fr_110px_110px] sm:grid-cols-[1fr_160px_160px] gap-x-4 gap-y-3 items-center text-sm">
                <span className="text-secondbase-color">Guest</span>
                <span className="text-secondbase-color">Guest pays</span>
                <span className="text-secondbase-color">List price</span>
                {GUESTS.map(({ key, label }) => (
                  <div key={key} className="contents">
                    <span className="font-medium text-base-color">{label}</span>
                    <NumberField hideLabel id={`${target}-${key}-price`} label={`${label}, guest pays`} value={pricing.rates[target][key].price} onChange={(price) => setRate(target, key, { price })} />
                    <NumberField hideLabel id={`${target}-${key}-was`} label={`${label}, list price`} value={pricing.rates[target][key].was} onChange={(was) => setRate(target, key, { was })} />
                  </div>
                ))}
              </div>
              <p className="text-sm text-secondbase-color mt-4">Infants under 1 are complimentary.</p>
            </SectionCard>
          ))}

          <SectionCard
            title={offer.label}
            description="Banner and struck-through list prices"
            actions={
              <label className="flex items-center gap-2 text-sm font-medium text-base-color">
                <Switch checked={offer.isActive} onCheckedChange={(isActive) => setOffer({ isActive })} />
                {offer.isActive ? "On" : "Off"}
              </label>
            }
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <NumberField id="offer-percent" label="Discount shown (%)" value={offer.percent} onChange={(percent) => setOffer({ percent })} />
              <div className="space-y-1.5">
                <Label htmlFor="offer-end">Valid through</Label>
                <DateTextInput id="offer-end" value={offer.validThrough} onChange={(validThrough) => setOffer({ validThrough })} />
              </div>
            </div>
            <p className="text-sm text-secondbase-color mt-4">
              Turning the offer off does not change what guests pay. Set the regular prices above as well.
            </p>
          </SectionCard>

          <SectionCard title="Supplements" description="Added to the total automatically">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <NumberField id="friday-adults" label="GKDE over a Friday, per adult ($)" value={pricing.fridayFee.adults} onChange={(adults) => setPricing((p) => ({ ...p, fridayFee: { ...p.fridayFee, adults } }))} />
              <NumberField id="friday-kids" label="GKDE over a Friday, per child ($)" value={pricing.fridayFee.kids} onChange={(kids) => setPricing((p) => ({ ...p, fridayFee: { ...p.fridayFee, kids } }))} />
              <NumberField id="late-days" label="Last-minute: days before start" value={pricing.lateDays} onChange={(lateDays) => setPricing((p) => ({ ...p, lateDays }))} />
              <NumberField id="late-rate" label="Last-minute supplement (%)" value={pricing.lateRatePercent} onChange={(lateRatePercent) => setPricing((p) => ({ ...p, lateRatePercent }))} />
            </div>
          </SectionCard>
        </div>

        <SectionCard title="Try a booking" description="Uses the prices on this page, saved or not" className="xl:sticky xl:top-20">
          <div className="space-y-4">
            <ReuseTabs
              options={PACKAGES.map((value) => ({ value, label: packageLabel[value] }))}
              value={pkg}
              onChange={(value) => setPkg(value as ExperiencePackage)}
            />
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="try-start">{pkg === "gkde" ? "First day" : "Friday"}</Label>
                <DateTextInput id="try-start" formatString="MMM d, yyyy" value={start} onChange={setStart} aria-invalid={isShabbatDateWrong} />
              </div>
              {pkg === "gkde" && <NumberField id="try-days" label="Dining days" min={1} value={days} onChange={setDays} />}
              {GUESTS.map(({ key, label }) => (
                <NumberField key={key} id={`try-${key}`} label={label} min={key === "adults" ? 1 : 0} value={guests[key]} onChange={(value) => setGuests((g) => ({ ...g, [key]: value }))} />
              ))}
            </div>
            {!isDateValid || isShabbatDateWrong ? (
              <p className="text-sm text-destructive">{isDateValid ? "A Shabbat package starts on a Friday." : "Choose a date."}</p>
            ) : (
              <QuoteLines pkg={pkg} quote={quote} />
            )}
          </div>
        </SectionCard>
      </div>
    </PageWraper>
  );
};

export default PricingPage;
