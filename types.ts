
// interfaces for product data
export interface Product {
  id: number;
  name: string;
  nameAr: string;
  price: number;
  category: string;
  categoryAr: string;
  image: string;
  inStock: boolean;
  rating: number;
  description: string;
  descriptionAr: string;
  story: string;
  storyAr: string;
  artisan: string;
  artisanAr: string;
  stockCount?: number;
}

// interfaces for blog content
export interface BlogArticle {
  id: number;
  title: string;
  titleAr: string;
  excerpt: string;
  excerptAr: string;
  content: string;
  contentAr: string;
  image: string;
  author: string;
  authorAr: string;
  date: string;
  dateAr: string;
}
