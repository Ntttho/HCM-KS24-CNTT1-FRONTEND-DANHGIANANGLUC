import React, { useState, useEffect } from 'react';
import { BookProduct, CategoryId, ProductVariant } from '../type/Type';

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (product: Omit<BookProduct, 'id'>, id?: string) => void;
  initialData: BookProduct | null;
}

export const ProductFormModal: React.FC<ProductFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}) => {
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [categoryId, setCategoryId] = useState<CategoryId>('novel');
  const [variant, setVariant] = useState<ProductVariant>('');
  const [price, setPrice] = useState<number>(0);

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setSku(initialData.sku);
      setCategoryId(initialData.categoryId);
      setVariant(initialData.variant);
      setPrice(initialData.price);
    } else {
      setName('');
      setSku('');
      setCategoryId('novel');
      setVariant('');
      setPrice(0);
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ name, sku, categoryId, variant, price }, initialData?.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
        <h2 className="mb-4 text-lg font-bold">
          {initialData ? 'Cập nhật sản phẩm' : 'Thêm sản phẩm mới'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Mã SKU</label>
            <input
              type="text"
              required
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              className="mt-1 w-full rounded border p-2"
              placeholder="VD: VH001"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Tên sách</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded border p-2"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium">Danh mục</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value as CategoryId)}
                className="mt-1 w-full rounded border p-2"
              >
                <option value="novel">Văn học</option>
                <option value="comic">Truyện tranh</option>
                <option value="skill">Kỹ năng</option>
                <option value="science">Khoa học</option>
                <option value="kids">Thiếu nhi</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium">Phiên bản</label>
              <select
                value={variant}
                onChange={(e) => setVariant(e.target.value as ProductVariant)}
                className="mt-1 w-full rounded border p-2"
              >
                <option value="">Tiêu chuẩn</option>
                <option value=" Plus">Plus</option>
                <option value=" Mini">Mini</option>
                <option value=" Pro">Pro</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium">Giá bán (VNĐ)</label>
            <input
              type="number"
              required
              min={0}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="mt-1 w-full rounded border p-2"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded border px-4 py-2 hover:bg-gray-100"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              {initialData ? 'Lưu thay đổi' : 'Thêm mới'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};