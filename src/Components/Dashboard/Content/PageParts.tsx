import { Link } from "react-router-dom";
import { ArrowRight, Pencil } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { ContentCollectionId } from "@/data/site/contentStores";
import { IContentItem } from "@/types";
import ContentManager from "./ContentManager";
import GalleryManager from "./GalleryManager";
import { usePageTopics } from "./usePageTopics";

/** One part of a website page, from top to bottom. */
export interface IPagePart {
  /** The texts and photo of this part, or the heading over its list, cards or photos. */
  topic?: string;
  /** Topics that are cards next to each other. */
  cards?: string[];
  list?: { collection: ContentCollectionId; scope?: string };
  gallery?: string;
  /** What this part shows from elsewhere in the dashboard. */
  link?: { text: string; to: string; label: string };
}

interface PagePartsProps {
  /** The page the texts belong to. */
  scope: string;
  parts: IPagePart[];
}

const card = "rounded-xl border border-border bg-white shadow-sm";

/** The texts of a part, as the page shows them. */
const TopicPreview = ({ name, items, onEdit }: { name: string; items: IContentItem[]; onEdit: () => void }) => {
  const { kicker, title, text, points, note, button, button2, sideButton } = items[0].values;
  const photo = items.flatMap((item) => item.values.photos ?? [])[0];
  const isOne = items.length === 1;
  const lines = isOne ? [text, Array.isArray(points) && points.join(" · "), note] : [items.map((item) => item.values.title).join(" · ")];
  return (
    <section className={`${card} flex flex-col sm:flex-row overflow-hidden`}>
      {photo && <img src={photo} alt="" loading="lazy" className="aspect-3/2 w-full shrink-0 bg-muted object-contain sm:aspect-auto sm:h-auto sm:w-60 sm:object-cover" />}
      <div className="flex min-w-0 flex-1 flex-wrap items-start justify-between gap-3 p-5">
        <div className="min-w-0 flex-1 basis-56">
          <p className="text-xs font-semibold text-third-color">{name}</p>
          {isOne && kicker && <p className="mt-2 text-xs text-secondbase-color">{kicker}</p>}
          {isOne && title && <h2 className="font-[Georgia,serif] text-xl text-base-color">{title}</h2>}
          {lines.filter(Boolean).map((line, index) => (
            <p key={index} className="mt-1 line-clamp-2 text-sm text-secondbase-color">
              {line}
            </p>
          ))}
          {isOne && (button || button2 || sideButton) && (
            <p className="mt-3 flex flex-wrap gap-2">
              {[button, button2, sideButton].filter(Boolean).map((label) => (
                <span key={String(label)} className="rounded-full bg-gold-soft px-3 py-1 text-xs text-base-color">
                  {label}
                </span>
              ))}
            </p>
          )}
        </div>
        <Button variant="outline" size="sm" aria-label={`Edit ${name}`} onClick={onEdit}>
          <Pencil /> Edit
        </Button>
      </div>
    </section>
  );
};

/** A page of the website from top to bottom: its texts, lists and photos in the order a guest sees them. */
const PageParts = ({ scope, parts }: PagePartsProps) => {
  const { groups, openTopic, form } = usePageTopics(scope);

  const editHeading = (topic?: string) =>
    topic && (
      <Button variant="outline" aria-label={`Edit ${topic}`} onClick={() => openTopic(topic)}>
        <Pencil /> Edit heading
      </Button>
    );

  return (
    <>
      {parts.map((part) => {
        const { topic, cards, list, gallery, link } = part;
        const items = topic ? groups.get(topic) : undefined;
        const title = items ? String(items[0].values.title) : "";
        if (list) return <ContentManager key={`${list.collection}-${list.scope}`} {...list} title={title || undefined} actions={editHeading(topic)} />;
        if (gallery) return <GalleryManager key={gallery} scope={gallery} title={title} actions={editHeading(topic)} />;
        if (link)
          return (
            <div key={link.text} className={`${card} flex flex-wrap items-center justify-between gap-3 px-5 py-4`}>
              <p className="text-sm text-secondbase-color">{link.text}</p>
              <Button variant="outline" size="sm" asChild>
                <Link to={link.to}>
                  {link.label} <ArrowRight />
                </Link>
              </Button>
            </div>
          );
        if (cards)
          return (
            <ul key={cards.join()} className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-5">
              {cards.map((name) => {
                const own = groups.get(name);
                return (
                  own && (
                    <li key={name} className="flex *:w-full">
                      <TopicPreview name={name} items={own} onEdit={() => openTopic(name)} />
                    </li>
                  )
                );
              })}
            </ul>
          );
        return items && <TopicPreview key={topic} name={topic!} items={items} onEdit={() => openTopic(topic!)} />;
      })}
      {form}
    </>
  );
};

export default PageParts;
