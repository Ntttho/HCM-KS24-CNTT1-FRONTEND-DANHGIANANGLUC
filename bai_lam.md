# BÀI LÀM – ĐÁNH GIÁ NĂNG LỰC FRONTEND (K24)

- **Mã đề:** 02
- **Họ tên:**
- **Lớp:**
- **Link repository:**
- **Hệ điều hành (Windows/macOS):**
- **Mã commit P2 đã nộp trước phút 90 (gõ `git log --oneline -1`):**
- **Phiên bản Node.js (gõ `node -v`):**

## 4.1. Giao diện danh sách sản phẩm

> Pha 1 – mức AI-0 (không dùng AI).

> Chấm trực tiếp trên mã nguồn thư mục booknest_admin. Đánh dấu `[x]` vào các mục đã làm để tự kiểm tra.

- [X] 4.1.1. Bố cục trang
- [X] 4.1.2. Bảng sản phẩm
- [X] 4.1.3. Định dạng dữ liệu
- [X] 4.1.4. Hiển thị trên điện thoại

## 4.2. Thêm, sửa, xoá sản phẩm qua API

> Pha 1 – mức AI-0 (không dùng AI).

> Chấm trực tiếp trên mã nguồn thư mục booknest_admin.

- [X] 4.2.1. Tải danh sách
- [X] 4.2.2. Form thêm sản phẩm
- [X] 4.2.3. Gửi form
- [X] 4.2.4. Sửa sản phẩm
- [X] 4.2.5. Xoá sản phẩm

## 4.3. Tìm kiếm, lọc và phân trang

> Pha 2 – mức AI-2 (được dùng AI, ghi nhật ký ở Mục 4.3.5).

> Mục 4.3.1 đến 4.3.3 và ý c của Mục 4.3.4 chấm trực tiếp trên mã nguồn.

- [ ] 4.3.1. Tìm kiếm và lọc
- [X] 4.3.2. Phân trang
- [X] 4.3.3. Đồng bộ URL

### 4.3.4. Phản biện mã do AI sinh

#### a Thao tác làm danh sách hiển thị sai

Các bước thao tác:

```text
Em tạo ra logic các hàm và prompt cho AI sinh ra input search component và pagination component để truyền prop là các dữ liệu cùng với function sự kiện cho các nút của component đó: "sinh ra input search component và pagination gắn các prop vào cho tôi nhé"
```

Kết quả hiển thị:

```text
Đã tạo và nối hai component:

InputSearch.tsx: nhận props value, onChange, placeholder.
"
import React from 'react';

interface InputSearchProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

export default function InputSearch({
    value,
    onChange,
    placeholder = 'Tìm theo tên hoặc SKU...',
}: InputSearchProps) {
    return (
        <label className="search-field">
            <span>Tìm kiếm</span>
            <input
                type="search"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
            />
        </label>
    );
}

"
PaginationFooter.tsx: nhận page, totalPages, onPageChange.

"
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
"
Trong ProductPage.tsx, tìm kiếm gọi API theo từ khóa và phân trang dùng total từ API cùng page/limit. Đã thêm kiểu dáng tương ứng vào App.css. Chưa chạy test hoặc build.
```

Kết quả đúng:

```text
giao diện hiển thị cả 2 đúng rồi
```

```
rồi thêm bộ lọc theo danh mục nữa nhé bạn

- AI hết token
- em tự làm phần lọc theo danh mục
```



#### b) Vì sao hook hiển thị sai
em không thực hiện cái này
(Viết 1-3 câu – xoá dòng này)

#### c) Hook đã sửa
em không thực hiện cái này
> Chấm trực tiếp trên file src/hooks/useProductSearch.js và trang danh sách.

### 4.3.5. Nhật ký dùng AI (giữ – sửa – loại bỏ)

> Ghi ít nhất 2 lần dùng AI có ảnh hưởng đến mã nộp. Không dùng AI trong Pha 2 thì xoá bảng và ghi "Không sử dụng AI trong Pha 2".

| Lần | Câu lệnh chính gửi cho AI | Đoạn mã hoặc ý AI đưa ra (file) | Quyết định (giữ/sửa/loại bỏ) | Lý do | Bằng chứng kiểm chứng (chạy thử gì, kết quả) |
|---|---|---|---|---|---|
| 1 | | | | | |
| 2 | | | | | |

## Ghi chú (không tính điểm)

(Trường hợp biên em đã xử lý và cách xử lý, ví dụ từ khoá chỉ có khoảng trắng, page=-3, page=999 – xoá dòng này)
