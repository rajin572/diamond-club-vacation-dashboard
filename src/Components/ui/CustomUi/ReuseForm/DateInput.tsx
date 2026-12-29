import { useState } from "react";
import { format } from "date-fns";
import { CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";
import { Calendar } from "../../calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../../popover";

interface DateInputProps {
  id?: string;
  value?: Date;
  onChange: (value: Date) => void;
  placeholder?: string;
  formatString?: string;
  /** The month that opens while no date is chosen. */
  defaultMonth?: Date;
  disabled?: (date: Date) => boolean;
  "aria-invalid"?: boolean;
}

/** A date box with the website's calendar instead of the browser's own one. */
export const DateInput = ({
  id,
  value,
  onChange,
  placeholder = "Pick a date",
  formatString = "EEE, MMM d, yyyy",
  defaultMonth,
  disabled,
  "aria-invalid": ariaInvalid,
}: DateInputProps) => {
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          id={id}
          type="button"
          aria-invalid={ariaInvalid}
          className={cn(
            "w-full h-9 flex items-center justify-between gap-2 px-3 py-2 text-base rounded-md border border-base-color/30 bg-primary-color shadow text-left cursor-pointer",
            "focus:outline-none focus:border-base-color/70 aria-invalid:border-destructive",
            !value && "text-base-color/60"
          )}
        >
          <span className="truncate">{value ? format(value, formatString) : placeholder}</span>
          <CalendarDays className="size-4.5 shrink-0 text-third-color" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-auto rounded-[18px] border-gold/50 bg-white p-0 shadow-xl" align="start">
        <Calendar
          mode="single"
          required
          autoFocus
          selected={value}
          defaultMonth={value ?? defaultMonth}
          onSelect={(date) => {
            onChange(date);
            setOpen(false);
          }}
          disabled={disabled}
        />
      </PopoverContent>
    </Popover>
  );
};

const toDate = (value?: string) => (value ? new Date(`${value}T12:00:00`) : undefined);

/** The same for a plain "yyyy-mm-dd" text. */
export const DateTextInput = ({
  value,
  onChange,
  defaultMonth,
  ...props
}: Omit<DateInputProps, "value" | "onChange" | "defaultMonth"> & {
  value?: string;
  onChange: (value: string) => void;
  defaultMonth?: string;
}) => (
  <DateInput {...props} value={toDate(value)} defaultMonth={toDate(defaultMonth)} onChange={(date) => onChange(format(date, "yyyy-MM-dd"))} />
);
