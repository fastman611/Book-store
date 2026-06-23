import { configureStore } from '@reduxjs/toolkit';
import booksReducer from '../features/books/booksSlice';

export const store = configureStore({
    reducer: {
        books: booksReducer,
    },
});
store.subscribe(() => {
    localStorage.setItem('books', JSON.stringify(store.getState().books.books));
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;