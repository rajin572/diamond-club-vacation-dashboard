import { useState } from "react";
import { Check, ChevronsUpDown, X } from "lucide-react";

interface Option {
    value: string;
    label: string;
}

export interface MultiSelectProps extends Omit<React.ComponentPropsWithoutRef<"button">, "onChange" | "value"> {
    value?: string[];
    onChange: (value: string[]) => void;
    options: Option[];
    placeholder?: string;
    className?: string;
}

// Multi-select component
export const MultiSelect = ({
    value = [],
    onChange,
    options = [],
    placeholder = "Select items...",
    className = "",
    ...props
}: MultiSelectProps) => {
    const [isOpen, setIsOpen] = useState(false);

    const selectedOptions = options.filter(opt => value.includes(opt.value));

    const toggleOption = (optionValue: string) => {
        const newValue = value.includes(optionValue)
            ? value.filter(v => v !== optionValue)
            : [...value, optionValue];
        onChange(newValue);
    };

    const removeOption = (optionValue: string, e: React.MouseEvent) => {
        e.stopPropagation();
        onChange(value.filter(v => v !== optionValue));
    };

    return (
        <div className="relative">
            <button
                type="button"
                className={`flex min-h-10 w-full items-center justify-between rounded-md border border-base-color/30 bg-primary-color px-3 py-2 text-left text-base shadow focus:outline-none focus:border-base-color/70 aria-invalid:border-destructive ${className}`}
                aria-haspopup="listbox"
                aria-expanded={isOpen}
                onClick={() => setIsOpen(!isOpen)}
                {...props}
            >
                <div className="flex flex-wrap gap-1 flex-1">
                    {selectedOptions.length === 0 ? (
                        <span className="text-muted-foreground">{placeholder}</span>
                    ) : (
                        selectedOptions.map(opt => (
                            <span
                                key={opt.value}
                                className="inline-flex items-center gap-1 rounded bg-gold-soft px-2 py-0.5 text-sm text-base-color"
                            >
                                {opt.label}
                                <X
                                    className="size-3 cursor-pointer hover:text-destructive"
                                    onClick={(e) => removeOption(opt.value, e)}
                                />
                            </span>
                        ))
                    )}
                </div>
                <ChevronsUpDown className="size-4 shrink-0 opacity-50 ml-2" />
            </button>

            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 z-40"
                        onClick={() => setIsOpen(false)}
                    />
                    <div className="absolute z-50 mt-1 w-full rounded-md border border-border bg-white shadow-lg">
                        <div role="listbox" aria-multiselectable="true" className="max-h-60 overflow-auto p-1">
                            {options.map(option => {
                                const isSelected = value.includes(option.value);
                                return (
                                    <button
                                        type="button"
                                        role="option"
                                        aria-selected={isSelected}
                                        key={option.value}
                                        className={`flex w-full text-left cursor-pointer items-center gap-2 rounded px-3 py-2 text-sm hover:bg-accent ${isSelected ? "bg-accent/50" : ""
                                            }`}
                                        onClick={() => toggleOption(option.value)}
                                    >
                                        <div className={`flex size-4 items-center justify-center rounded border ${isSelected ? "border-secondary-color bg-secondary-color" : "border-input"
                                            }`}>
                                            {isSelected && <Check className="size-3 text-white" />}
                                        </div>
                                        {option.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};