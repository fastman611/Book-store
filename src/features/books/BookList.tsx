import React, { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import { deleteBook, deleteBooks } from './booksSlice';
import type { Book } from './types';

interface BookListProps {
    onEdit: (book: Book) => void;
}

const BookList: React.FC<BookListProps> = ({ onEdit }) => {
    const dispatch = useAppDispatch();
    const books = useAppSelector(state => state.books.books);

    // 本地状态
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [sortBy, setSortBy] = useState<'name' | 'price' | 'category'>('name');
    const [sortAsc, setSortAsc] = useState(true);

    // 排序逻辑
    const sortedBooks = [...books].sort((a, b) => {
        let compare = 0;
        if (sortBy === 'name') compare = a.name.localeCompare(b.name);
        else if (sortBy === 'category') compare = a.category.localeCompare(b.category);
        else if (sortBy === 'price') compare = a.price - b.price;
        return sortAsc ? compare : -compare;
    });

    // 全取消全选
    const handleSelectAll = (checked: boolean) => {
        if (checked) {
            setSelectedIds(sortedBooks.map(b => b.id));
        } else {
            setSelectedIds([]);
        }
    };

    // 单个选择
    const handleSelectOne = (id: string, checked: boolean) => {
        if (checked) {
            setSelectedIds([...selectedIds, id]);
        } else {
            setSelectedIds(selectedIds.filter(selected => selected !== id));
        }
    };

    // 全删除
    const handleDeleteSelected = () => {
        if (selectedIds.length === 0) return;
        if (window.confirm(`确定删除选中的 ${selectedIds.length} 本书吗？`)) {
            dispatch(deleteBooks(selectedIds));
            setSelectedIds([]);
        }
    };

    // 单本删除
    const handleDeleteOne = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        if (window.confirm('确定删除这本书吗？')) {
            dispatch(deleteBook(id));
        }
    };

    return (
        <div>
            {/*排序和批量删除*/}
            <div style={{ marginBottom: '1rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div>
                    <label>排序依据：
                        <select value={sortBy} onChange={e => setSortBy(e.target.value as any)}>
                            <option value="name">书名</option>
                            <option value="price">价格</option>
                            <option value="category">分类</option>
                        </select>
                    </label>
                    <button onClick={() => setSortAsc(!sortAsc)} style={{ marginLeft: '0.5rem' }}>
                        {sortAsc ? '升序' : '降序'}
                    </button>
                </div>
                <button onClick={handleDeleteSelected} disabled={selectedIds.length === 0}>
                    删除选中 ({selectedIds.length})
                </button>
            </div>

            {/*表格*/}
            <table border={1} cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr>
                        <th>
                            <input
                                type="checkbox"
                                checked={selectedIds.length === sortedBooks.length && sortedBooks.length > 0}
                                onChange={(e) => handleSelectAll(e.target.checked)}
                            />
                        </th>
                        <th>书名</th>
                        <th>价格</th>
                        <th>分类</th>
                        <th>操作</th>
                    </tr>
                </thead>
                <tbody>
                    {sortedBooks.map(book => (
                        <tr
                            key={book.id}
                            onClick={() => onEdit(book)}
                            style={{ cursor: 'pointer' }}
                        >
                            <td onClick={(e) => e.stopPropagation()}>
                                <input
                                    type="checkbox"
                                    checked={selectedIds.includes(book.id)}
                                    onChange={(e) => handleSelectOne(book.id, e.target.checked)}
                                />
                            </td>
                            <td>{book.name}</td>
                            <td>¥{book.price}</td>
                            <td>{book.category}</td>
                            <td>
                                <button onClick={(e) => handleDeleteOne(book.id, e)}>删除</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default BookList;