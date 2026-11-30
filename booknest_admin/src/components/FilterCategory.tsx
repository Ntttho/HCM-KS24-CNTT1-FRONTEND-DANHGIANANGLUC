import React from 'react';
import { Category } from '../type/Type';

export default function FilterCategory({ value, categories, onChange }) {
    return (
        <div>
            <select
                value={value}
                onChange={(event) => onChange(event.target.value)}
            >
                <option value="">Tất cả danh mục</option>

                {categories.map((category: Category) => (
                    <option
                        key={category.id}
                        value={category.id}
                    >
                        {category.name}
                    </option>
                ))}
            </select>
        </div>
    );
}