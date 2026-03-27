export interface ArticleSection {
  heading: string;
  content: string[];
}

export interface ArticleContent {
  title: string;
  subtitle: string;
  author: string;
  date: string;
  category: string;
  sections: ArticleSection[];
  takeaways?: string[];
}
