import { Hotel, ImageOff } from "lucide-react";
import { useProgramOptions } from "@/hooks/useProgramOptions";
import { cn } from "@/lib/utils";
import { IHotel } from "@/types";

interface HotelCardsProps {
  hotels: IHotel[];
  /** A hotel's id, or "all". */
  value: string;
  onChange: (hotelId: string) => void;
  /** The last line of a card, such as "15 rooms". */
  countText: (hotelId: string) => string;
  /** Adds a first card for all hotels together. */
  withAll?: boolean;
}

const HotelCards = ({ hotels, value, onChange, countText, withAll }: HotelCardsProps) => {
  const programs = useProgramOptions();
  const cards = [
    ...(withAll ? [{ id: "all", name: "All hotels", program: "All programs", photo: undefined }] : []),
    ...hotels.map((h) => ({
      id: h._id,
      name: h.name,
      program: programs.filter((option) => h.programs.some((id) => id === option.value)).map((option) => option.label).join(", "),
      photo: h.photos[0],
    })),
  ];

  return (
    <div className={cn("grid grid-cols-2 lg:grid-cols-3 gap-4", withAll ? "xl:grid-cols-6" : "xl:grid-cols-5")}>
      {cards.map((card) => (
        <button
          key={card.id}
          type="button"
          aria-pressed={card.id === value}
          onClick={() => onChange(card.id)}
          className={cn(
            "flex flex-col overflow-hidden rounded-xl border bg-white text-left shadow-sm transition-colors cursor-pointer",
            card.id === value ? "border-third-color ring-1 ring-third-color" : "border-border hover:border-third-color/50"
          )}
        >
          {card.photo ? (
            <img src={card.photo} alt="" className="h-28 w-full shrink-0 object-cover" />
          ) : (
            <span
              className={cn(
                "flex h-28 w-full shrink-0 items-center justify-center",
                card.id === "all" ? "bg-secondary-color text-gold" : "bg-muted text-secondbase-color"
              )}
            >
              {card.id === "all" ? <Hotel className="size-7" /> : <ImageOff className="size-5" />}
            </span>
          )}
          <span className="block p-4">
            <span className="block text-sm font-semibold text-base-color">{card.name}</span>
            <span className="block text-xs text-secondbase-color mt-0.5">{card.program}</span>
            <span className="block text-xs text-secondbase-color mt-2">{countText(card.id)}</span>
          </span>
        </button>
      ))}
    </div>
  );
};

export default HotelCards;
