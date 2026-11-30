import React from 'react';

interface PaginationFooterProps {
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

export default function PaginationFooter({
    page,
    totalPages,
    onPageChange,
}: PaginationFooterProps) {
    if (totalPages <= 1) return null;

    return (
        <nav className="pagination" aria-label="Phân trang sản phẩm">
            <button
                type="button"
                className="pagination-button"
                onClick={() => onPageChange(page - 1)}
                disabled={page === 1}
                aria-label="Trang trước"
            >
                Trước
            </button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
                <button
                    key={pageNumber}
                    type="button"
                    className={`pagination-button${pageNumber === page ? ' is-active' : ''}`}
                    onClick={() => onPageChange(pageNumber)}
                    aria-current={pageNumber === page ? 'page' : undefined}
                >
                    {pageNumber}
                </button>
            ))}
            <button
                type="button"
                className="pagination-button"
                onClick={() => onPageChange(page + 1)}
                disabled={page === totalPages}
                aria-label="Trang sau"
            >
                Sau
            </button>
        </nav>
    );
}
