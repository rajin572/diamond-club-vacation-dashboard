import { Fragment, useEffect, useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { FormBase, FormInput, FormSelect, FormTextarea } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { DateTextInput } from "@/Components/ui/CustomUi/ReuseForm/DateInput";
import { MultiSelect } from "@/Components/ui/CustomUi/ReuseForm/MultiSelect";
import { Button } from "@/Components/ui/button";
import { SelectItem } from "@/Components/ui/select";
import { cn } from "@/lib/utils";
import { ContentValues, IFormField } from "@/types";
import PhotoField from "./PhotoField";

type TextValues = Record<string, string | string[]>;

interface RecordFormModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  fields: IFormField[];
  /** Empty for a new item. */
  values?: ContentValues;
  submitLabel: string;
  /** A rule across several fields. Returns the field to mark and the message. */
  validate?: (values: ContentValues) => { field: string; message: string } | null;
  onSave: (values: ContentValues) => void;
}

const optionsOf = (field: IFormField, values: ContentValues) =>
  typeof field.options === "function" ? field.options(values) : (field.options ?? []);

/** The chosen options that are still offered. */
const pickedOf = (field: IFormField, values: ContentValues) => {
  const value = values[field.name];
  return Array.isArray(value) ? value.filter((entry) => optionsOf(field, values).some((option) => option.value === entry)) : [];
};

const buildSchema = (fields: IFormField[], validate?: RecordFormModalProps["validate"]) =>
  z.record(z.string(), z.union([z.string(), z.array(z.string())])).superRefine((values, ctx) => {
    fields.forEach((field) => {
      const value = values[field.name];
      const text = typeof value === "string" ? value.trim() : "";
      const fail = (message: string) => ctx.addIssue({ code: "custom", path: [field.name], message });
      if (field.type === "multiselect") {
        if (field.required && optionsOf(field, values).length && !pickedOf(field, values).length) fail(`Choose: ${field.label.toLowerCase()}`);
        return;
      }
      const isEmpty = field.type === "photos" ? !value?.length : !text;
      if (isEmpty) {
        if (field.required) fail(`${field.type === "select" ? "Choose" : "Add"}: ${field.label.toLowerCase()}`);
      } else if (field.type === "number" && !(Number(text) >= 0)) fail("Enter a number, 0 or more");
      else if (field.type === "email" && !z.email().safeParse(text).success) fail("Enter a valid email address");
      else if (field.type === "url" && !/^https?:\/\/\S+$/.test(text)) fail("Start with https://");
      else if (field.type === "select" && !optionsOf(field, values).some((option) => option.value === text))
        fail(`Choose: ${field.label.toLowerCase()}`);
    });
    const issue = validate?.(values);
    if (issue) ctx.addIssue({ code: "custom", path: [issue.field], message: issue.message });
  });

const toText = (fields: IFormField[], values: ContentValues = {}): TextValues =>
  Object.fromEntries(
    fields.map((field) => {
      const value = values[field.name] ?? "";
      if (field.type === "photos" || field.type === "multiselect") return [field.name, Array.isArray(value) ? value : []];
      return [field.name, Array.isArray(value) ? value.join("\n") : value];
    })
  );

const fromText = (fields: IFormField[], values: TextValues): ContentValues =>
  Object.fromEntries(
    fields.map((field) => {
      const value = values[field.name];
      if (field.type === "multiselect") return [field.name, pickedOf(field, values)];
      if (typeof value !== "string") return [field.name, value];
      if (field.type === "lines") return [field.name, value.split("\n").map((line) => line.trim()).filter(Boolean)];
      return [field.name, value.trim()];
    })
  );

const RecordFormModal = ({ open, onClose, title, description, fields, values, submitLabel, validate, onSave }: RecordFormModalProps) => {
  const schema = useMemo(() => buildSchema(fields, validate), [fields, validate]);
  const { control, handleSubmit, reset, watch, setValue } = useForm<TextValues>({
    resolver: zodResolver(schema),
    defaultValues: toText(fields, values),
  });

  useEffect(() => {
    if (open) reset(toText(fields, values));
  }, [open, fields, values, reset]);

  const current = watch();

  return (
    <ReusableModal
      open={open}
      onOpenChange={(v) => !v && onClose()}
      title={title}
      description={description}
      maxWidth="sm:max-w-2xl"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="secondary" type="submit" form="record-form">
            {submitLabel}
          </Button>
        </>
      }
    >
      <form id="record-form" noValidate onSubmit={handleSubmit((next) => onSave(fromText(fields, next)))}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
          {fields.map((field) => {
            const { name, label, type = "text", placeholder } = field;
            const description = field.description ?? (type === "lines" ? "One per line." : undefined);
            const shared = { control, name, label: field.required ? label : `${label} (optional)`, description };
            return (
              <Fragment key={name}>
                {field.heading && (
                  <h3 className="sm:col-span-2 border-b border-border pt-3 pb-2 text-sm font-semibold text-third-color first:pt-0">{field.heading}</h3>
                )}
                <div className={cn("min-w-0", !field.half && "sm:col-span-2")}>
                  {type === "photos" ? (
                    <FormBase {...shared}>
                      {({ value, onChange, id }) => (
                        <PhotoField id={id} value={Array.isArray(value) ? value : []} onChange={onChange} maxPhotos={field.maxPhotos} isLogo={field.isLogo} />
                      )}
                    </FormBase>
                  ) : type === "multiselect" ? (
                    <FormBase {...shared}>
                      {({ onChange, id, "aria-invalid": isInvalid }) => {
                        const options = optionsOf(field, current);
                        const picked = pickedOf(field, current);
                        return (
                          <MultiSelect
                            id={id}
                            aria-invalid={isInvalid}
                            options={options}
                            disabled={!options.length}
                            placeholder={placeholder ?? "Select one or more"}
                            value={picked}
                            onChange={(next) => {
                              onChange(next);
                              Object.entries(field.onPick?.(next, picked, current) ?? {}).forEach(([target, value]) => setValue(target, value));
                            }}
                          />
                        );
                      }}
                    </FormBase>
                  ) : type === "date" ? (
                    <FormBase {...shared}>
                      {({ value, onChange, id, "aria-invalid": isInvalid }) => (
                        <DateTextInput
                          id={id}
                          aria-invalid={isInvalid}
                          value={String(value ?? "")}
                          onChange={onChange}
                        />
                      )}
                    </FormBase>
                  ) : type === "select" ? (
                    <FormSelect {...shared}>
                      {optionsOf(field, current).map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </FormSelect>
                  ) : type === "textarea" || type === "lines" ? (
                    <FormTextarea {...shared} />
                  ) : (
                    <FormInput {...shared} type={type === "url" ? "text" : type} placeholder={placeholder} />
                  )}
                </div>
              </Fragment>
            );
          })}
        </div>
      </form>
    </ReusableModal>
  );
};

export default RecordFormModal;
