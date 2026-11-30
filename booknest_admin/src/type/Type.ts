
export interface Category {
  id: CategoryId;
  name: string;
}

export type ProductVariant = '' | ' Plus' | ' Mini' | ' Pro';

export interface BookProduct {
  id: string;
  sku: string;
  name: string;
  categoryId: CategoryId;
  variant: ProductVariant;
  price: number;
}

export type CategoryId = 'novel' | 'comic' | 'skill' | 'science' | 'kids';

export const categories: { id: CategoryId; name: string }[] = [
    { id: 'novel', name: 'Văn học' },
    { id: 'comic', name: 'Truyện tranh' },
    { id: 'skill', name: 'Kỹ năng' },
    { id: 'science', name: 'Khoa học' },
    { id: 'kids', name: 'Thiếu nhi' },
];

export type Product = {
    id: string;
    sku: string;
    name: string;
    categoryId: CategoryId;
    price: number;
    stock: number;
    status: 'active' | 'inactive'; // Hoặc boolean tùy backend của bạn
};

export type fetchProduct = {
    data: Product[];
    total: number;
}