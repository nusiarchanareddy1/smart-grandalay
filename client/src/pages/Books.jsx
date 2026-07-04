import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import SearchBar from '../components/SearchBar';
import BookCard from '../components/BookCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { booksAPI, borrowAPI } from '../services/api';
import { useToast } from '../hooks/useToast';

const Books = ({ admin = false }) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [author, setAuthor] = useState('');
  const [borrowing, setBorrowing] = useState(null);
  const navigate = useNavigate();
  const { toast, showToast } = useToast();

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.q = search;
      if (category) params.category = category;
      if (author) params.author = author;
      const { data } = search || category || author
        ? await booksAPI.search(params)
        : await booksAPI.getAll();
      setBooks(data.data);
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to load books', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBooks(); }, []);

  const handleSearch = () => fetchBooks();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (search || category || author) fetchBooks();
    }, 400);
    return () => clearTimeout(timer);
  }, [search, category, author]);

  const handleBorrow = async (bookId) => {
    setBorrowing(bookId);
    try {
      await borrowAPI.borrow(bookId);
      showToast('Book borrowed successfully!');
      fetchBooks();
    } catch (err) {
      showToast(err.response?.data?.message || 'Borrow failed', 'error');
    } finally {
      setBorrowing(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this book?')) return;
    try {
      await booksAPI.delete(id);
      showToast('Book deleted');
      fetchBooks();
    } catch (err) {
      showToast(err.response?.data?.message || 'Delete failed', 'error');
    }
  };

  const categories = [...new Set(books.map((b) => b.category))];

  return (
    <DashboardLayout title={admin ? 'Manage Books' : 'Browse Books'} toast={toast}>
      <div className="books-toolbar">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search by title, author, or ISBN..."
        />
        <div className="filter-row">
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="form-select">
            <option value="">All Categories</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <input
            className="form-input"
            placeholder="Filter by author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
          <button className="btn btn-primary btn-sm" onClick={handleSearch}>Search</button>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : books.length === 0 ? (
        <div className="empty-state card"><p>No books found.</p></div>
      ) : (
        <div className="books-grid">
          {books.map((book) => (
            <BookCard
              key={book._id}
              book={book}
              onBorrow={!admin ? handleBorrow : undefined}
              onEdit={admin ? (id) => navigate(`/admin/books/edit/${id}`) : undefined}
              onDelete={admin ? handleDelete : undefined}
              showActions
              borrowing={borrowing === book._id}
            />
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};

export default Books;
