import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Book } from './types';
import { v4 as uuidv4 } from 'uuid';

// 定义 State 类型
interface BooksState {
    books: Book[];
}
const loadFromLocalStorage = (): Book[] => {
    try {
        const data = localStorage.getItem('books');
        return data ? JSON.parse(data) : [];
    } catch {
        return [];
    }
};

const saveToLocalStorage = (books: Book[]) => {
    localStorage.setItem('books', JSON.stringify(books));
};
const initialState: BooksState = {
    books: loadFromLocalStorage().length ? loadFromLocalStorage() : [
        { id: uuidv4(), name: 'JavaScript 高级程序设计', price: 99, category: '编程', description: '红宝书' },
        { id: uuidv4(), name: '三体', price: 68, category: '科幻', description: '刘慈欣作品' },
    ],
};
const booksSlice = createSlice({
    name: 'books',
    initialState,
    reducers: {
        // 添加书籍：payload 不包含 id，我们在内部生成
        addBook: (state, action: PayloadAction<Omit<Book, 'id'>>) => {
            const newBook: Book = {
                id: uuidv4(),
                ...action.payload,
            };
            state.books.push(newBook);
        },
        // 更新书籍：payload 包含完整 Book（含 id）
        updateBook: (state, action: PayloadAction<Book>) => {
            const index = state.books.findIndex(book => book.id === action.payload.id);
            if (index !== -1) {
                state.books[index] = action.payload;
            }
        },
        // 删除单本书
        deleteBook: (state, action: PayloadAction<string>) => {
            state.books = state.books.filter(book => book.id !== action.payload);
        },
        // 批量删除
        deleteBooks: (state, action: PayloadAction<string[]>) => {
            state.books = state.books.filter(book => !action.payload.includes(book.id));
        },
    },
});

export const { addBook, updateBook, deleteBook, deleteBooks } = booksSlice.actions;

export default booksSlice.reducer;