import { useRef } from "react";
import { ImagePlus, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/Components/ui/button";
import SectionCard from "@/Components/Dashboard/Shared/SectionCard";
import { contentStores } from "@/data/site/contentStores";
import { newId } from "@/data/sampleStore";
// import {
//   useGetContentQuery,
//   useCreateContentMutation,
//   useMoveContentMutation,
//   useDeleteContentMutation,
// } from "@/redux/features/content/contentApi";
// import { recordFormData } from "@/utils/recordFormData";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

interface GalleryManagerProps {
  /** Which gallery of the website, such as "st-regis" or "st-regis-pools". */
  scope: string;
  title: string;
  /** Left of "Add photos". */
  actions?: React.ReactNode;
}

const GalleryManager = ({ scope, title, actions }: GalleryManagerProps) => {
  const input = useRef<HTMLInputElement>(null);

  // TODO: wire to the contentApi hooks once the endpoints exist.
  // const { data, isFetching } = useGetContentQuery({ collection: "gallery", scope, limit: 100 });
  // const [createContent] = useCreateContentMutation();
  // const [moveContent] = useMoveContentMutation();
  // const [deleteContent] = useDeleteContentMutation();
  const store = contentStores.gallery;
  const photos = store.useItems().filter((item) => item.scope === scope);

  const addPhotos = (added: string[]) => {
    // const res = await tryCatchWrapper(
    //   createContent,
    //   { params: { collection: "gallery" }, body: await recordFormData({ photos: added }, { scope }) },
    //   { toastLoadingMessage: "Uploading..." }
    // );
    // if (!res?.success) return;
    store.add(...added.map((photo) => ({ _id: newId(), scope, isVisible: true, values: { photos: [photo] } })));
    toast.success(`${added.length} ${added.length === 1 ? "photo" : "photos"} added at the end`);
  };

  const handleAdd = (event: React.ChangeEvent<HTMLInputElement>) => {
    const added = Array.from(event.target.files ?? []).map((file) => URL.createObjectURL(file));
    event.target.value = "";
    if (added.length) addPhotos(added);
  };

  const handleFirst = (id: string) => {
    // const res = await tryCatchWrapper(moveContent, { params: { collection: "gallery", id }, body: { targetId: photos[0]._id } });
    // if (!res?.success) return;
    store.move(id, photos[0]._id);
  };

  const handleRemove = (id: string) => {
    // const res = await tryCatchWrapper(deleteContent, { params: { collection: "gallery", id } });
    // if (!res?.success) return;
    store.remove(id);
    toast.success("Photo removed");
  };

  return (
    <SectionCard
      title={title}
      description={`${photos.length} ${photos.length === 1 ? "photo" : "photos"} on the website`}
      actions={
        <>
          {actions}
          <Button variant="secondary" onClick={() => input.current?.click()}>
            <ImagePlus /> Add photos
          </Button>
        </>
      }
    >
      <input ref={input} type="file" accept="image/*" multiple className="hidden" aria-label={title} onChange={handleAdd} />
      {photos.length === 0 && <p className="py-8 text-center text-sm text-secondbase-color">No photos yet.</p>}
      <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6 gap-3">
        {photos.map((item, index) => (
          <li key={item._id} className="overflow-hidden rounded-lg border border-border">
            <img src={item.values.photos?.[0]} alt={`Photo ${index + 1}`} loading="lazy" className="h-32 w-full object-cover" />
            <div className="flex items-center justify-between px-2 py-1">
              <span className="text-xs text-secondbase-color">{index + 1}</span>
              <span className="flex">
                <Button variant="ghost" size="sm" disabled={index === 0} aria-label={`Move photo ${index + 1} to the front`} title="Move to the front" onClick={() => handleFirst(item._id)}>
                  <Star />
                </Button>
                <Button variant="ghost" size="sm" className="text-destructive" aria-label={`Remove photo ${index + 1}`} title="Remove" onClick={() => handleRemove(item._id)}>
                  <Trash2 />
                </Button>
              </span>
            </div>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
};

export default GalleryManager;
