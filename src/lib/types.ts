export interface Article {
  id: string;
  title: string;
  source: string;
  publicationDate: string;
  imageUrl: string;
  content: string;
  topic: 'Technology' | 'Politics' | 'Business' | 'Health' | 'World';
}
