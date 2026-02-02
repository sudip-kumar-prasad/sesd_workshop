import React, { useState, useEffect, useCallback } from 'react';
import { booksApi, type Book } from './api/books';
import { Search, Plus, Trash2, Edit2, ChevronLeft, ChevronRight, X } from 'lucide-react';

const App: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    category: '',
    price: 0,
    stock: 0,
    publishedDate: new Date().toISOString().split('T')[0],
    description: ''
  });

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    try {
      const response = await booksApi.getAll({
        page,
        limit: 5,
        search,
        category,
        sortBy,
        sortOrder
      });
      setBooks(response.data.items);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Failed to fetch books:', error);
    } finally {
      setLoading(false);
    }
  }, [page, search, category, sortBy, sortOrder]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const handleCreateOrUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingBook) {
        await booksApi.update(editingBook._id, formData);
      } else {
        await booksApi.create(formData);
      }
      setIsFormOpen(false);
      setEditingBook(null);
      setFormData({
        title: '', author: '', isbn: '', category: '',
        price: 0, stock: 0, publishedDate: new Date().toISOString().split('T')[0], description: ''
      });
      fetchBooks();
    } catch (error: any) {
      const message = error?.response?.data?.message || 'Operation failed. Please check inputs.';
      alert(message);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      await booksApi.delete(id);
      fetchBooks();
    }
  };

  const startEdit = (book: Book) => {
    setEditingBook(book);
    setFormData({
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      category: book.category,
      price: book.price,
      stock: book.stock,
      publishedDate: book.publishedDate,
      description: book.description || ''
    });
    setIsFormOpen(true);
  };

  return (
    <div className="container">
      <header className="flex" style={{ justifyContent: 'space-between', marginBottom: '2rem' }}>
        <h1>📚 Library Central</h1>
        <button className="btn btn-primary flex" onClick={() => setIsFormOpen(true)}>
          <Plus size={18} /> Add New Book
        </button>
      </header>

      {/* Filters & Search */}
      <div className="card flex" style={{ gap: '1rem', flexWrap: 'wrap' }}>
        <div className="flex" style={{ flex: 1, minWidth: '300px', background: '#f3f4f6', padding: '0.5rem 1rem', borderRadius: '8px' }}>
          <Search size={18} color="#9ca3af" />
          <input
            type="text"
            placeholder="Search books..."
            style={{ border: 'none', background: 'transparent', width: '100%', outline: 'none', padding: '0.5rem' }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className="form-input" style={{ width: 'auto', margin: 0 }} value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="Programming">Programming</option>
          <option value="Fiction">Fiction</option>
          <option value="Science">Science</option>
          <option value="History">History</option>
        </select>
        <select className="form-input" style={{ width: 'auto', margin: 0 }} value={`${sortBy}-${sortOrder}`} onChange={(e) => {
          const [field, order] = e.target.value.split('-');
          setSortBy(field);
          setSortOrder(order as 'asc' | 'desc');
        }}>
          <option value="createdAt-desc">Newest First</option>
          <option value="price-asc">Price (Low to High)</option>
          <option value="price-desc">Price (High to Low)</option>
          <option value="title-asc">Title (A-Z)</option>
        </select>
      </div>

      {/* Book List */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {loading ? (
          <div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.map(book => (
                <tr key={book._id}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{book.title}</div>
                    <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>ISBN: {book.isbn}</div>
                  </td>
                  <td>{book.author}</td>
                  <td><span className="badge">{book.category}</span></td>
                  <td>${book.price.toFixed(2)}</td>
                  <td>{book.stock}</td>
                  <td style={{ textAlign: 'right' }}>
                    <button className="btn" style={{ color: '#3b82f6' }} onClick={() => startEdit(book)}><Edit2 size={18} /></button>
                    <button className="btn" style={{ color: '#ef4444' }} onClick={() => handleDelete(book._id)}><Trash2 size={18} /></button>
                  </td>
                </tr>
              ))}
              {books.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '3rem' }}>No books found.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      <div className="pagination">
        <button
          className="btn"
          disabled={page === 1}
          onClick={() => setPage(p => p - 1)}
        >
          <ChevronLeft size={20} />
        </button>
        <div style={{ display: 'flex', alignItems: 'center', padding: '0 1rem', fontWeight: 500 }}>
          Page {page} of {totalPages}
        </div>
        <button
          className="btn"
          disabled={page === totalPages}
          onClick={() => setPage(p => p + 1)}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Modal Form */}
      {isFormOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 1000
        }}>
          <div className="card" style={{ width: '100%', maxWidth: '500px', margin: '1rem', position: 'relative' }}>
            <button
              onClick={() => setIsFormOpen(false)}
              style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'transparent', border: 'none', cursor: 'pointer' }}
            >
              <X size={24} />
            </button>
            <h2>{editingBook ? 'Edit Book' : 'Add New Book'}</h2>
            <form onSubmit={handleCreateOrUpdate}>
              <div className="form-group">
                <label>Title</label>
                <input required className="form-input" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Author</label>
                <input required className="form-input" value={formData.author} onChange={e => setFormData({ ...formData, author: e.target.value })} />
              </div>
              <div className="grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <div className="form-group">
                  <label>ISBN</label>
                  <input
                    required
                    className="form-input"
                    value={formData.isbn}
                    onChange={e => setFormData({ ...formData, isbn: e.target.value })}
                    minLength={10}
                    maxLength={13}
                    placeholder="e.g., 9780135957059"
                  />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select required className="form-input" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                    <option value="">Select...</option>
                    <option value="Programming">Programming</option>
                    <option value="Fiction">Fiction</option>
                    <option value="Science">Science</option>
                    <option value="History">History</option>
                  </select>
                </div>
              </div>
              <div className="grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <div className="form-group">
                  <label>Price ($)</label>
                  <input required type="number" step="0.01" className="form-input" value={formData.price} onChange={e => setFormData({ ...formData, price: parseFloat(e.target.value) })} />
                </div>
                <div className="form-group">
                  <label>Stock</label>
                  <input required type="number" className="form-input" value={formData.stock} onChange={e => setFormData({ ...formData, stock: parseInt(e.target.value) })} />
                </div>
              </div>
              <div className="form-group">
                <label>Published Date</label>
                <input required type="date" className="form-input" value={formData.publishedDate} onChange={e => setFormData({ ...formData, publishedDate: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Description (Optional)</label>
                <textarea className="form-input" rows={3} value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
              </div>
              <div className="flex" style={{ marginTop: '2rem', justifyContent: 'flex-end' }}>
                <button type="button" className="btn" onClick={() => setIsFormOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">
                  {editingBook ? 'Update Book' : 'Add Book'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
