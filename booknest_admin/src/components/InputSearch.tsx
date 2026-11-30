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
