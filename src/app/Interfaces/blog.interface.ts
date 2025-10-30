export interface IBlog {
  _id: string;
  title: string;
  slug?: string; // SEO-friendly URL
  author: string; // could be userId or name
  category: string; // e.g., "Skincare", "Makeup", "Haircare"
  tags?: string[]; // ["bridal", "glow", "tips"]
  description: string; // full content (HTML or Markdown)
  image: string; // cover image URL
  likes: number;
  views?: number;
  comments?: IComment[];
  status?: "Draft" | "Published" | "Archived";
  readingTime?: string | number; // e.g., "4 min read"
  isDeleted?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IComment {
  user: string;
  comment: string;
  date: Date;
}
