import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { CategoryId, categories, Product } from '../type/Type';
import InputSearch from '../components/InputSearch';
import PaginationFooter from '../components/PaginationFooter';
import FilterCategory from '../components/FilterCategory';

const PAGE_SIZE = 10;

type ApiProduct = {
    id: number | string;
    sku: string;
    name: string;
    category: CategoryId;
    price: number;
    stock: number;
    status: 'active' | 'inactive';
};

type ApiProductList = {
    data: ApiProduct[];
    total: number;
};

type ProductFormData = Omit<Product, 'id'>;

const emptyFormData: ProductFormData = {
    sku: '',
    name: '',
    categoryId: 'novel',
    price: 0,
    stock: 0,
    status: 'active',
};

function toProduct(apiProduct: ApiProduct): Product {
    return {
        id: String(apiProduct.id),
        sku: apiProduct.sku,
        name: apiProduct.name,
        categoryId: apiProduct.category,
        price: apiProduct.price,
        stock: apiProduct.stock,
        status: apiProduct.status,
    };
}

function getErrorMessage(error: unknown, fallback: string) {
    if (axios.isAxiosError<{ message?: unknown }>(error)) {
        const message = error.response?.data?.message;
        if (typeof message === 'string') return message;
    }
    return error instanceof Error ? error.message : fallback;
}

function ProductPage() {
    const [listProduct, setListProduct] = useState<Product[]>([]);
    const [productfix, setProductfix] = useState<Product | null>(null);
    const [productDelete, setProductDelete] = useState<Product | null>(null);
    const [isModalAddOpen, setIsModalAddOpen] = useState(false);
    const [isModalEditOpen, setIsModalEditOpen] = useState(false);
    const [isModalDeleteOpen, setIsModalDeleteOpen] = useState(false);
    const [formData, setFormData] = useState<ProductFormData>(emptyFormData);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [keyword, setKeyword] = useState('');
    const [refreshKey, setRefreshKey] = useState(0);
    const[keyFilterCategory, setKeyFilterCategory] = useState(keyword);

    const [pageError, setPageError] = useState('');
    const [formError, setFormError] = useState('');
    const [deleteError, setDeleteError] = useState('');

    useEffect(() => {
        const controller = new AbortController();
        let isActive = true;

        const timeout = window.setTimeout(() => {
            setIsLoading(true);
            setPageError('');

            axios
                .get<ApiProductList>('/api/products', {
                    params: { q: keyword.trim(), page, limit: PAGE_SIZE },
                    signal: controller.signal,
                })
                .then((response) => {
                    if (!isActive) return;

                    const maxPage = Math.max(1, Math.ceil(response.data.total / PAGE_SIZE));
                    setTotal(response.data.total);
                    if (page > maxPage) {
                        setListProduct([]);
                        setPage(maxPage);
                        return;
                    }
                    setListProduct(response.data.data.map(toProduct));
                })
                .catch((error: unknown) => {
                    if (!isActive || axios.isCancel(error)) return;
                    setPageError(getErrorMessage(error, 'Không thể tải danh sách sản phẩm.'));
                })
                .finally(() => {
                    if (isActive) setIsLoading(false);
                });
        }, keyword ? 300 : 0);

        return () => {
            isActive = false;
            window.clearTimeout(timeout);
            controller.abort();
        };
    }, [keyword, page, refreshKey]);

    const totalPages = Math.ceil(total / PAGE_SIZE);

    const handleKeywordChange = (newKeyword: string) => {
        setKeyword(newKeyword);
        setPage(1);
    };

    const pageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= totalPages && newPage !== page) {
            setPage(newPage);
        }
    };

    const getCategoryName = (categoryId: CategoryId) => {
        const category = categories.find((item) => item.id === categoryId);
        return category ? category.name : categoryId;
    };

    const formatPrice = (price: number) => `${price.toLocaleString('vi-VN')} đ`;

    const closeFormModal = () => {
        setIsModalAddOpen(false);
        setIsModalEditOpen(false);
        setProductfix(null);
        setFormError('');
    };

    const openAddModal = () => {
        setFormData(emptyFormData);
        setProductfix(null);
        setFormError('');
        setIsModalAddOpen(true);
    };

    const openEditModal = (product: Product) => {
        setProductfix(product);
        setFormData({
            sku: product.sku,
            name: product.name,
            categoryId: product.categoryId,
            price: product.price,
            stock: product.stock,
            status: product.status,
        });
        setFormError('');
        setIsModalEditOpen(true);
    };

    const openDeleteModal = (product: Product) => {
        setProductDelete(product);
        setDeleteError('');
        setIsModalDeleteOpen(true);
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsSaving(true);
        setFormError('');

        const payload = {
            sku: formData.sku.trim(),
            name: formData.name.trim(),
            category: formData.categoryId,
            price: formData.price,
            stock: formData.stock,
            status: formData.status,
        };

        try {
            if (productfix) {
                await axios.put(`/api/products/${productfix.id}`, payload);
            } else {
                await axios.post('/api/products', payload);
                setPage(1);
            }
            setRefreshKey((current) => current + 1);
            closeFormModal();
        } catch (error: unknown) {
            setFormError(getErrorMessage(error, 'Không thể lưu sản phẩm.'));
        } finally {
            setIsSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!productDelete) return;

        setIsDeleting(true);
        setDeleteError('');
        try {
            await axios.delete(`/api/products/${productDelete.id}`);
            setIsModalDeleteOpen(false);
            setProductDelete(null);
            setRefreshKey((current) => current + 1);
        } catch (error: unknown) {
            setDeleteError(getErrorMessage(error, 'Không thể xóa sản phẩm.'));
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <div>
            <header className="navbar">BookNest Admin</header>

            <main className="container">
                <div className="page-header">
                    <h1 className="page-title">Sản phẩm</h1>
                    <button className="btn-add" type="button" onClick={openAddModal}>
                        Thêm sản phẩm
                    </button>
                </div>

                <div className="products-toolbar">
                    <InputSearch
                        value={keyword}
                        onChange={handleKeywordChange}
                        placeholder="Tìm theo tên hoặc SKU..."
                    />
                    <FilterCategory categories={categories} value={keyFilterCategory} onChange={(value: string) => setKeyFilterCategory(value) }/>
                    <span className="product-count">{total} sản phẩm</span>
                </div>

                {pageError && <p className="page-error" role="alert">{pageError}</p>}

                <div className="table-wrapper">
                    <table className="product-table">
                        <thead>
                            <tr>
                                <th>Tên</th>
                                <th>SKU</th>
                                <th>Danh mục</th>
                                <th>Giá</th>
                                <th>Tồn kho</th>
                                <th>Trạng thái</th>
                                <th>Thao tác</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading ? (
                                <tr><td colSpan={7} className="empty-row">Đang tải sản phẩm...</td></tr>
                            ) : listProduct.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="empty-row">
                                        {keyword ? 'Không tìm thấy sản phẩm phù hợp.' : 'Chưa có sản phẩm nào.'}
                                    </td>
                                </tr>
                            ) : listProduct
                            .filter((product) => !keyFilterCategory || product.categoryId === keyFilterCategory)
                            
                            .map((product) => (
                                <tr key={product.id}>
                                    <td data-label="Tên">{product.name}</td>
                                    <td data-label="SKU">{product.sku}</td>
                                    <td data-label="Danh mục">{getCategoryName(product.categoryId)}</td>
                                    <td data-label="Giá">{formatPrice(product.price)}</td>
                                    <td data-label="Tồn kho">
                                        {product.stock === 0 ? (
                                            <span className="badge badge-out-of-stock">Hết sách</span>
                                        ) : product.stock}
                                    </td>
                                    <td data-label="Trạng thái">
                                        {product.status === 'inactive' ? (
                                            <span className="badge badge-inactive">Ngừng phát hành</span>
                                        ) : (
                                            <span className="badge badge-active">Đang phát hành</span>
                                        )}
                                    </td>
                                    <td data-label="Thao tác">
                                        <div className="action-group">
                                            <button
                                                className="btn-edit"
                                                type="button"
                                                onClick={() => openEditModal(product)}
                                            >
                                                Sửa
                                            </button>
                                            <button
                                                className="btn-delete"
                                                type="button"
                                                onClick={() => openDeleteModal(product)}
                                            >
                                                Xóa
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <PaginationFooter
                    page={page}
                    totalPages={totalPages}
                    onPageChange={pageChange}
                />
            </main>

            {(isModalAddOpen || isModalEditOpen) && (
                <div className="modal-overlay" onClick={closeFormModal}>
                    <div className="modal-box" onClick={(event) => event.stopPropagation()}>
                        <div className="modal-header">
                            <h2>{isModalAddOpen ? 'Thêm sản phẩm' : 'Cập nhật sản phẩm'}</h2>
                            <button className="modal-close" type="button" onClick={closeFormModal} aria-label="Đóng">
                                ×
                            </button>
                        </div>

                        <form className="modal-form" onSubmit={handleSubmit}>
                            <label className="form-group">
                                Mã SKU
                                <input
                                    type="text"
                                    required
                                    pattern="[A-Z]{2}-[0-9]{5}"
                                    title="SKU có dạng AB-12345"
                                    value={formData.sku}
                                    onChange={(event) => setFormData({ ...formData, sku: event.target.value })}
                                />
                            </label>

                            <label className="form-group">
                                Tên sản phẩm
                                <input
                                    type="text"
                                    required
                                    minLength={3}
                                    maxLength={100}
                                    value={formData.name}
                                    onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                                />
                            </label>

                            <label className="form-group">
                                Danh mục
                                <select
                                    required
                                    value={formData.categoryId}
                                    onChange={(event) =>
                                        setFormData({ ...formData, categoryId: event.target.value as CategoryId })
                                    }
                                >
                                    {categories.map((category) => (
                                        <option key={category.id} value={category.id}>{category.name}</option>
                                    ))}
                                </select>
                            </label>

                            <div className="form-row">
                                <label className="form-group">
                                    Giá bán (đ)
                                    <input
                                        type="number"
                                        required
                                        min={1}
                                        value={formData.price}
                                        onChange={(event) =>
                                            setFormData({ ...formData, price: Number(event.target.value) })
                                        }
                                    />
                                </label>
                                <label className="form-group">
                                    Tồn kho
                                    <input
                                        type="number"
                                        required
                                        min={0}
                                        step={1}
                                        value={formData.stock}
                                        onChange={(event) =>
                                            setFormData({ ...formData, stock: Number(event.target.value) })
                                        }
                                    />
                                </label>
                            </div>

                            <label className="form-group">
                                Trạng thái
                                <select
                                    value={formData.status}
                                    onChange={(event) =>
                                        setFormData({
                                            ...formData,
                                            status: event.target.value as Product['status'],
                                        })
                                    }
                                >
                                    <option value="active">Đang phát hành</option>
                                    <option value="inactive">Ngừng phát hành</option>
                                </select>
                            </label>

                            {formError && <p className="form-error" role="alert">{formError}</p>}

                            <div className="modal-footer">
                                <button type="button" className="btn-cancel" onClick={closeFormModal}>
                                    Hủy
                                </button>
                                <button type="submit" className="btn-submit" disabled={isSaving}>
                                    {isSaving ? 'Đang lưu...' : isModalAddOpen ? 'Thêm mới' : 'Lưu thay đổi'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {isModalDeleteOpen && productDelete && (
                <div className="modal-overlay" onClick={() => setIsModalDeleteOpen(false)}>
                    <div
                        className="modal-box modal-box-sm"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="modal-header">
                            <h2>Xác nhận xóa</h2>
                            <button
                                className="modal-close"
                                type="button"
                                onClick={() => setIsModalDeleteOpen(false)}
                                aria-label="Đóng"
                            >
                                ×
                            </button>
                        </div>
                        <p className="modal-confirm-text">
                            Bạn có chắc chắn muốn xóa sản phẩm <strong>{productDelete.name}</strong> ({productDelete.sku}) không?
                        </p>
                        {deleteError && <p className="form-error" role="alert">{deleteError}</p>}
                        <div className="modal-footer">
                            <button
                                type="button"
                                className="btn-cancel"
                                onClick={() => setIsModalDeleteOpen(false)}
                            >
                                Hủy
                            </button>
                            <button
                                type="button"
                                className="btn-confirm-delete"
                                onClick={handleDelete}
                                disabled={isDeleting}
                            >
                                {isDeleting ? 'Đang xóa...' : 'Xóa sản phẩm'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ProductPage;
