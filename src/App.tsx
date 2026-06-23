import React, { useState } from 'react';
import BookList from './features/books/BookList';
import BookFormModal from './features/books/BookFormModal';
import type { Book } from './features/books/types';

function App() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);

  return (
    <div style={{ padding: '2rem' }}>
      <h1>线上图书系统</h1>
      <button onClick={() => setShowAddModal(true)}>添加书籍</button>
      <BookList onEdit={setEditingBook} />

      {/* 添加弹窗 */}
      {showAddModal && (
        <BookFormModal onClose={() => setShowAddModal(false)} />
      )}

      {/* 编辑弹窗 */}
      {editingBook && (
        <BookFormModal
          initialBook={editingBook}
          onClose={() => setEditingBook(null)}
        />
      )}
    </div>
  );
}

export default App;
