import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import { booksAPI } from '../services/api';
import { useToast } from '../hooks/useToast';

const emptyForm = {
  title: '', author: '', isbn: '', publisher: '', category: 'General',
  description: '', quantity: 1, coverImage: '', publishedDate: ''
};

const AddBook = () => {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [fetchingISBN, setFetchingISBN] = useState(false);
  const navigate = useNavigate();
  const { toast, showToast } = useToast();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Please choose a valid image file', 'error');
      return;
    }

    if (file.size > 1024 * 1024) {
      showToast('Image must be smaller than 1 MB', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setForm((prev) => ({ ...prev, coverImage: reader.result }));
    reader.onerror = () => showToast('Failed to read image file', 'error');
    reader.readAsDataURL(file);
  };

  const handleISBNFetch = async () => {
    if (!form.isbn) return showToast('Enter an ISBN first', 'error');
    setFetchingISBN(true);
    try {
      const { data } = await booksAPI.fetchISBN(form.isbn);
      setForm((prev) => ({ ...prev, ...data.data }));
      showToast('Book details fetched from Google Books!');
    } catch {
      showToast('ISBN not found. Please enter details manually.', 'error');
    } finally {
      setFetchingISBN(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await booksAPI.create({ ...form, quantity: Number(form.quantity) });
      showToast('Book added successfully!');
      setTimeout(() => navigate('/admin/books'), 1000);
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to add book', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout title="Add New Book" toast={toast}>
      <form className="book-form card" onSubmit={handleSubmit}>
        <div className="isbn-fetch-row">
          <div className="form-group flex-grow">
            <label>ISBN Number</label>
            <input name="isbn" value={form.isbn} onChange={handleChange} required placeholder="9780141036144" />
          </div>
          <button type="button" className="btn btn-outline" onClick={handleISBNFetch} disabled={fetchingISBN}>
            {fetchingISBN ? <LoadingSpinner size="sm" /> : 'Fetch from Google Books'}
          </button>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Title</label>
            <input name="title" value={form.title} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Author</label>
            <input name="author" value={form.author} onChange={handleChange} required />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Publisher</label>
            <input name="publisher" value={form.publisher} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Category</label>
            <input name="category" value={form.category} onChange={handleChange} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Quantity</label>
            <input name="quantity" type="number" min="1" value={form.quantity} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Published Date</label>
            <input name="publishedDate" value={form.publishedDate} onChange={handleChange} />
          </div>
        </div>

        <div className="form-group">
          <label>Cover Image URL</label>
          <input name="coverImage" value={form.coverImage} onChange={handleChange} placeholder="https://..." />
        </div>

        <div className="form-group">
          <label>Upload Book Image</label>
          <input type="file" accept="image/*" onChange={handleImageUpload} />
          <p className="field-help">Choose a JPG, PNG, or WebP image under 1 MB.</p>
        </div>

        {form.coverImage && (
          <div className="cover-preview">
            <img src={form.coverImage} alt="Cover preview" />
          </div>
        )}

        <div className="form-group">
          <label>Description</label>
          <textarea name="description" value={form.description} onChange={handleChange} rows={4} />
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-outline" onClick={() => navigate('/admin/books')}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Adding...' : 'Add Book'}
          </button>
        </div>
      </form>
    </DashboardLayout>
  );
};

export default AddBook;
