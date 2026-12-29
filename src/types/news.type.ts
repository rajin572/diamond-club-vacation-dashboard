export interface INewsItem {
  _id: string;
  date: string;
  category: string;
  title: string;
  summary: string;
  image: string | null;
  pdfHref: string;
  cta: string;
  isPublished: boolean;
}
