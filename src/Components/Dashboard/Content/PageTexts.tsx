import { Pencil } from "lucide-react";
import { Button } from "@/Components/ui/button";
import SectionCard from "@/Components/Dashboard/Shared/SectionCard";
import { cn } from "@/lib/utils";
import { IContentItem } from "@/types";
import { usePageTopics } from "./usePageTopics";

interface PageTextsProps {
  /** The hotel, program or page the texts belong to. */
  scope: string;
  title: string;
  description?: string;
  /** Arranges the topics like the website's page. Without it they are one grid. */
  blocks?: IPageBlock[];
  /** Photos of topics that take theirs from another list, by topic. */
  photos?: Record<string, string | undefined>;
}

export interface IPageBlock {
  /** The topic that holds the heading, or the heading itself. */
  heading: string;
  topics: string[];
  columns: 2 | 3 | 5;
  /** The topic with the large card on top. */
  wide?: string;
  /** The cards are on the page itself, so they show the title and text they have there. */
  isOnPage?: boolean;
}

/** The place of the texts that are a card on the hotel page. */
const HOTEL_CARD = "Card on the hotel page";

const gridClass = { 2: "grid-cols-2", 3: "grid-cols-2 md:grid-cols-3", 4: "grid-cols-2 lg:grid-cols-4", 5: "grid-cols-2 md:grid-cols-3 lg:grid-cols-5" };

/** What a card is about: where its parts are, or the text itself when it has one part. */
const summaryOf = (items: IContentItem[]) => {
  const { place, title, text } = items[0].values;
  const summary = items.length > 1 ? [...new Set(items.map((item) => item.values.place))] : [place || title, !place && text];
  return summary.filter(Boolean).join(" · ");
};

/** Stands in for the photo of a topic that has none: its own title, or the names it lists. */
const previewOf = (items: IContentItem[]) => {
  const { title, text, points } = items[0].values;
  const preview = title || text || points;
  return Array.isArray(preview) ? preview.join(", ") : preview;
};

/** The texts and photos written in the pages themselves. One card and one form for each topic. */
const PageTexts = ({ scope, title, description = "The titles, texts and photos of the page itself", blocks, photos }: PageTextsProps) => {
  const { groups, openTopic, form } = usePageTopics(scope);

  const renderCard = (name: string, items: IContentItem[], block?: IPageBlock) => {
    const photo = items.flatMap((item) => item.values.photos ?? [])[0] ?? photos?.[name];
    const card = block?.isOnPage ? (items.find((item) => item.values.place === HOTEL_CARD) ?? items[0]) : undefined;
    const isWide = block?.wide === name;
    return (
      <li key={name} className={cn("flex", isWide && "col-span-full mx-auto w-full max-w-2xl")}>
        <button
          type="button"
          aria-label={`Edit ${name}`}
          onClick={() => openTopic(name)}
          className="group flex w-full min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-white text-left shadow-sm transition-colors cursor-pointer hover:border-third-color/50"
        >
          <span className={cn("relative flex w-full shrink-0 items-center justify-center bg-muted", isWide ? "aspect-2/1" : "aspect-3/2")}>
            {photo ? (
              <img src={photo} alt="" loading="lazy" className={cn("absolute inset-0 size-full", isWide ? "object-cover" : "object-contain")} />
            ) : (
              <span className="line-clamp-3 px-4 text-center font-[Georgia,serif] text-lg text-secondbase-color">{previewOf(items)}</span>
            )}
          </span>
          <span className="flex flex-1 flex-col p-4">
            {card ? (
              <span className="font-[Georgia,serif] text-lg leading-snug text-base-color">{card.values.title}</span>
            ) : (
              <span className="text-sm font-semibold text-base-color">{name}</span>
            )}
            <span className="mt-0.5 mb-3 line-clamp-2 text-xs text-secondbase-color">{card ? card.values.place === HOTEL_CARD && card.values.text : summaryOf(items)}</span>
            <span className="mt-auto flex items-center gap-2 text-sm font-medium text-base-color group-hover:text-third-color">
              <Pencil className="size-4" /> Edit
            </span>
          </span>
        </button>
      </li>
    );
  };

  return (
    <SectionCard title={title} description={description}>
      {blocks ? (
        <div className="mx-auto max-w-4xl space-y-10 py-4">
          {blocks.map((block) => {
            const heading = groups.get(block.heading);
            const isOwnTopic = heading && !block.topics.includes(block.heading);
            const topics = block.topics.filter((name) => groups.has(name));
            return (
              <section key={block.heading}>
                <h3 className="mb-4 flex items-center justify-center gap-2 text-center font-[Georgia,serif] text-2xl text-base-color">
                  {heading ? previewOf(heading) : block.heading}
                  {isOwnTopic && (
                    <Button variant="ghost" size="sm" aria-label={`Edit ${block.heading}`} title="Edit this heading" onClick={() => openTopic(block.heading)}>
                      <Pencil />
                    </Button>
                  )}
                </h3>
                <ul className={cn("grid gap-4", gridClass[block.columns === 5 && topics.length === 4 ? 4 : block.columns])}>
                  {topics.map((name) => renderCard(name, groups.get(name)!, block))}
                </ul>
              </section>
            );
          })}
        </div>
      ) : (
        <ul className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
          {[...groups].map(([name, items]) => renderCard(name, items))}
        </ul>
      )}

      {form}
    </SectionCard>
  );
};

export default PageTexts;
