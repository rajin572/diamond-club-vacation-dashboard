import { useState } from "react";
import dayjs from "dayjs";
import { FileText, ImageOff, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { Button } from "@/Components/ui/button";
import { Switch } from "@/Components/ui/switch";
import NewsModal, { NewsFormValues } from "@/Components/Dashboard/News/NewsModal";
import { newId } from "@/data/sampleStore";
import { newsStore } from "@/data/sample/stores";
import { INewsItem } from "@/types";
// import {
//   useGetNewsQuery,
//   useCreateNewsMutation,
//   useUpdateNewsMutation,
//   useDeleteNewsMutation,
// } from "@/redux/features/news/newsApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

const NewsPage = () => {
  // TODO: wire to the newsApi hooks once the endpoints exist.
  // const { data, isFetching } = useGetNewsQuery();
  // const [createNews] = useCreateNewsMutation();
  // const [updateNews] = useUpdateNewsMutation();
  // const [deleteNews] = useDeleteNewsMutation();
  const news = [...newsStore.useItems()].sort((a, b) => b.date.localeCompare(a.date));
  const [selected, setSelected] = useState<INewsItem | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const openForm = (item: INewsItem | null) => {
    setSelected(item);
    setIsFormOpen(true);
  };

  const handleSave = (item: INewsItem | null, values: NewsFormValues) => {
    // const { image, pdf, ...fields } = values;
    // const formData = new FormData();
    // formData.append("data", JSON.stringify(fields));
    // if (image[0]) formData.append("image", image[0].file);
    // if (pdf[0]) formData.append("pdf", pdf[0].file);
    // const res = item
    //   ? await tryCatchWrapper(updateNews, { params: { id: item._id }, body: formData }, { toastLoadingMessage: "Saving..." })
    //   : await tryCatchWrapper(createNews, { body: formData }, { toastLoadingMessage: "Saving..." });
    // if (!res?.success) return;
    const changes = {
      title: values.title,
      category: values.category,
      date: dayjs(values.date).format("YYYY-MM-DD"),
      summary: values.summary,
      cta: values.cta || "Read more",
      ...(values.image[0] ? { image: values.image[0].preview } : {}),
      ...(values.pdf[0] ? { pdfHref: values.pdf[0].file.name } : {}),
    };
    if (item) newsStore.update(item._id, changes);
    else newsStore.addFirst({ _id: newId(), image: null, pdfHref: "", isPublished: false, ...changes });
    toast.success(item ? "News saved" : "News added. Switch it on to publish it.");
    setIsFormOpen(false);
  };

  const handlePublish = (item: INewsItem, isPublished: boolean) => {
    // const res = await tryCatchWrapper(updateNews, { params: { id: item._id }, body: { isPublished } });
    // if (!res?.success) return;
    newsStore.update(item._id, { isPublished });
    toast.success(isPublished ? "News published" : "News hidden");
  };

  const handleDelete = (item: INewsItem) => {
    // const res = await tryCatchWrapper(deleteNews, { params: { id: item._id } }, { toastLoadingMessage: "Deleting..." });
    // if (!res?.success) return;
    newsStore.remove(item._id);
    toast.success("News deleted");
    setIsDeleteOpen(false);
  };

  return (
    <PageWraper
      title="News Feed"
      description="Shown at /casa-nizuc/news, newest first"
      actions={
        <Button variant="secondary" onClick={() => openForm(null)}>
          <Plus /> Add news
        </Button>
      }
    >
      {news.length === 0 && (
        <p className="rounded-xl border border-border bg-white py-10 text-center text-sm text-secondbase-color">
          No news yet. Add the first item.
        </p>
      )}

      {news.map((item) => (
        <article key={item._id} className="flex flex-col md:flex-row overflow-hidden rounded-xl border border-border bg-white shadow-sm">
          {item.image ? (
            <img src={item.image} alt="" className="h-44 w-full object-cover md:h-auto md:w-64" />
          ) : (
            <span className="flex h-44 items-center justify-center bg-muted text-secondbase-color md:h-auto md:w-64">
              <ImageOff className="size-5" />
            </span>
          )}
          <div className="flex-1 p-5">
            <p className="text-sm text-third-color font-medium">
              {item.category}, {dayjs(item.date).format("MMMM D, YYYY")}
            </p>
            <h2 className="text-lg font-semibold text-base-color mt-1">{item.title}</h2>
            <p className="text-sm text-secondbase-color mt-2 max-w-3xl">{item.summary}</p>
            <p className="flex items-center gap-1.5 text-sm text-secondbase-color mt-3 break-all">
              <FileText className="size-4 shrink-0" /> {item.pdfHref || "No PDF added"}
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-4">
              <label className="flex items-center gap-2 text-sm font-medium text-base-color mr-2">
                <Switch checked={item.isPublished} onCheckedChange={(v) => handlePublish(item, v)} />
                {item.isPublished ? "Published" : "Hidden"}
              </label>
              <Button variant="outline" size="sm" onClick={() => openForm(item)}>
                <Pencil /> Edit
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-destructive"
                onClick={() => {
                  setSelected(item);
                  setIsDeleteOpen(true);
                }}
              >
                <Trash2 /> Delete
              </Button>
            </div>
          </div>
        </article>
      ))}

      <NewsModal open={isFormOpen} onClose={() => setIsFormOpen(false)} item={selected} onSave={handleSave} />

      <ConfirmModal<INewsItem>
        open={isDeleteOpen}
        onCancel={() => setIsDeleteOpen(false)}
        currentRecord={selected}
        onConfirm={handleDelete}
        title="Delete this news item?"
        description={selected?.title}
        confirmText="Delete"
      />
    </PageWraper>
  );
};

export default NewsPage;
