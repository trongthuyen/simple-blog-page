export interface FormattedPost {
  id: string;
  createdAt?: string;
  updatedAt?: string;
  title: string;
  category: string;
  content: string;
  author: string;
  image: string;
  snippet: string;
  tableOfContentsLevel?: number;
}

export interface TableOfContent {
  id: string;
  src: string;
  text: string;
  level: number;
}
