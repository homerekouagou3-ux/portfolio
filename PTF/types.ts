
export type Category = 'STRATÉGIE BUSINESS & ROI' | 'SEO MODERNE & IA' | 'PSYCHOLOGIE DE VENTE & INFLUENCE';

export interface Article {
  id: string;
  title: string;
  category: Category;
  image: string;
  content: string;
}
