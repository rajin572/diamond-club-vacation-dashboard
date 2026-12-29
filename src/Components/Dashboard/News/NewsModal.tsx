import { useEffect } from "react";
import dayjs from "dayjs";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { FormDatePicker, FormInput, FormSelect, FormTextarea, FormUpload } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { FileWithPreview } from "@/Components/ui/CustomUi/ReuseForm/FileUpload";
import { Button } from "@/Components/ui/button";
import { FieldGroup } from "@/Components/ui/field";
import { SelectItem } from "@/Components/ui/select";
import { INewsItem } from "@/types";

const CATEGORIES = ["Press release", "News", "Announcement"];

const schema = z.object({
  title: z.string().trim().min(1, "Add a title"),
  category: z.string().min(1, "Choose a category"),
  date: z.date({ error: "Choose a date" }),
  summary: z.string().trim().min(1, "Add a short summary"),
  cta: z.string().trim(),
  image: z.array(z.custom<FileWithPreview>()),
  pdf: z.array(z.custom<FileWithPreview>()),
});

export type NewsFormValues = z.infer<typeof schema>;

interface NewsModalProps {
  open: boolean;
  onClose: () => void;
  /** null adds a new item. */
  item: INewsItem | null;
  onSave: (item: INewsItem | null, values: NewsFormValues) => void;
}

const NewsModal = ({ open, onClose, item, onSave }: NewsModalProps) => {
  const { control, handleSubmit, reset } = useForm<NewsFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { title: "", category: CATEGORIES[0], date: new Date(), summary: "", cta: "", image: [], pdf: [] },
  });

  useEffect(() => {
    if (!open) return;
    reset({
      title: item?.title ?? "",
      category: item?.category ?? CATEGORIES[0],
      date: item ? dayjs(item.date).toDate() : new Date(),
      summary: item?.summary ?? "",
      cta: item?.cta ?? "",
      image: [],
      pdf: [],
    });
  }, [open, item, reset]);

  return (
    <ReusableModal
      open={open}
      onOpenChange={(v) => !v && onClose()}
      title={item ? "Edit news" : "Add news"}
      maxWidth="sm:max-w-xl"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="secondary" type="submit" form="news-form">
            {item ? "Save news" : "Add news"}
          </Button>
        </>
      }
    >
      <form id="news-form" onSubmit={handleSubmit((values) => onSave(item, values))}>
        <FieldGroup>
          <FormInput control={control} name="title" label="Title" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormSelect control={control} name="category" label="Category">
              {CATEGORIES.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </FormSelect>
            <FormDatePicker control={control} name="date" label="Date" />
          </div>
          <FormTextarea control={control} name="summary" label="Summary" />
          <FormInput control={control} name="cta" label="Button text" placeholder="Read more" />
          <FormUpload control={control} name="image" label="Photo" maxFiles={1} />
          <FormUpload control={control} name="pdf" label="PDF" accept="application/pdf" maxFiles={1} />
        </FieldGroup>
      </form>
    </ReusableModal>
  );
};

export default NewsModal;
