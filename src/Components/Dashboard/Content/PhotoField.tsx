import { useRef } from "react";
import { ImagePlus, Star, Trash2 } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { cn } from "@/lib/utils";

interface PhotoFieldProps {
  id: string;
  value: string[];
  onChange: (photos: string[]) => void;
  maxPhotos?: number;
  isLogo?: boolean;
}

const PhotoField = ({ id, value, onChange, maxPhotos = 20, isLogo }: PhotoFieldProps) => {
  const input = useRef<HTMLInputElement>(null);

  const handleFiles = (event: React.ChangeEvent<HTMLInputElement>) => {
    const added = Array.from(event.target.files ?? []).map((file) => URL.createObjectURL(file));
    event.target.value = "";
    onChange(maxPhotos === 1 ? added.slice(0, 1) : [...value, ...added].slice(0, maxPhotos));
  };

  return (
    <div className="space-y-3">
      {value.length > 0 && (
        <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {value.map((photo, index) => (
            <li key={photo} className="overflow-hidden rounded-lg border border-border bg-white">
              <img src={photo} alt={`Photo ${index + 1}`} loading="lazy" className={cn("h-20 w-full object-contain", isLogo && "bg-secondary-color p-2")} />
              <div className="flex items-center justify-between px-1.5 py-1">
                {index === 0 ? (
                  <span className="px-1 text-xs font-medium text-third-color">{isLogo ? "First" : "Main"}</span>
                ) : (
                  <button
                    type="button"
                    aria-label={isLogo ? `Put logo ${index + 1} first` : `Make photo ${index + 1} the main photo`}
                    title={isLogo ? "Put first" : "Make main photo"}
                    className="rounded p-1.5 text-secondbase-color hover:bg-muted cursor-pointer"
                    onClick={() => onChange([photo, ...value.filter((item) => item !== photo)])}
                  >
                    <Star className="size-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  aria-label={`Remove photo ${index + 1}`}
                  title="Remove"
                  className="rounded p-1.5 text-destructive hover:bg-muted cursor-pointer"
                  onClick={() => onChange(value.filter((item) => item !== photo))}
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      {(value.length < maxPhotos || maxPhotos === 1) && (
        <Button type="button" variant="outline" className="w-fit" onClick={() => input.current?.click()}>
          <ImagePlus /> {isLogo ? "Add logo" : maxPhotos === 1 && value.length ? "Replace photo" : maxPhotos === 1 ? "Add photo" : "Add photos"}
        </Button>
      )}
      <input ref={input} id={id} type="file" accept="image/*" multiple={maxPhotos > 1} className="hidden" onChange={handleFiles} />
    </div>
  );
};

export default PhotoField;
