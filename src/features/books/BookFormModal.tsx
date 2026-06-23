import React, { useState, useEffect } from 'react';
import { useAppDispatch } from '../../app/hooks';
import { addBook, updateBook, deleteBook } from './booksSlice';
import type { Book } from './types';

interface Props {
    initialBook?: Book; // 可选，存在即为编辑模式
    onClose: () => void;
}

const BookFormModal: React.FC<Props> = ({ initialBook, onClose }) => {
    const dispatch = useAppDispatch();
    const [formData, setFormData] = useState({
        name: '',
        price: 0,
        category: '',
        description: '',
    });

    // 如果是编辑模式，用 initialBook 填充表单
    useEffect(() => {
        if (initialBook) {
            setFormData({
                name: initialBook.name,
                price: initialBook.price,
                category: initialBook.category,
                description: initialBook.description,
            });
        }
    }, [initialBook]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'price' ? parseFloat(value) || 0 : value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (initialBook) {
            // 编辑
            dispatch(updateBook({ ...initialBook, ...formData }));
        } else {
            // 新增
            dispatch(addBook(formData));
        }
        onClose();
    };

    const handleDelete = () => {
        if (initialBook && window.confirm('确定删除这本书吗？')) {
            dispatch(deleteBook(initialBook.id));
            onClose();
        }
    };

    return (
        <div style={overlayStyle} onClick={onClose}>
            <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
                <h2>{initialBook ? '编辑书籍' : '添加书籍'}</h2>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label>书名：</label>
                        <input name="name" value={formData.name} onChange={handleChange} required />
                    </div>
                    <div>
                        <label>价格：</label>
                        <input name="price" type="number" value={formData.price} onChange={handleChange} required />
                    </div>
                    <div>
                        <label>分类：</label>
                        <input name="category" value={formData.category} onChange={handleChange} required />
                    </div>
                    <div>
                        <label>描述：</label>
                        <textarea name="description" value={formData.description} onChange={handleChange} />
                    </div>
                    <div style={{ marginTop: '1rem' }}>
                        <button type="submit">{initialBook ? '保存' : '添加'}</button>
                        {initialBook && (
                            <button type="button" onClick={handleDelete} style={{ marginLeft: '0.5rem', background: 'red', color: 'white' }}>
                                删除
                            </button>
                        )}
                        <button type="button" onClick={onClose} style={{ marginLeft: '0.5rem' }}>取消</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// 简单样式（你可以用 CSS 模块或 styled-components 替代）
const overlayStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
};

const modalStyle: React.CSSProperties = {
    background: '#fff',
    padding: '2rem',
    borderRadius: '8px',
    width: '400px',
    maxWidth: '90%',
};

export default BookFormModal;