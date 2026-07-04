import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import { booksAPI } from '../services/api';
import { useToast } from '../hooks/useToast';

const EditBook = () => {
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const { toast, showToast } = useToast();

  useEffect(() => {
    booksAPI.getById(id)
      .then(({ data }) => setForm(data.data))
      .catch(() => showToast('Book not found', 'error'))
      .finally(() => setLoading(false));
  }, [id]);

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await booksAPI.update(id, { ...form, quantity: Number(form.quantity) });
      showToast('Book updated successfully!');
      setTimeout(() => navigate('/admin/books'), 1000);
    } catch (err) {
      showToast(err.response?.data?.message || 'Update failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading || !form) return <DashboardLayout title="Edit Book"><LoadingSpinner /></DashboardLayout>;

  return (
    <DashboardLayout title="Edit Book" toast={toast}>
      <form className="book-form card" onSubmit={handleSubmit}>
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
            <label>ISBN</label>
            <input name="isbn" value={form.isbn} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Quantity</label>
            <input name="quantity" type="number" min="1" value={form.quantity} onChange={handleChange} required />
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
        <div className="form-group">
          <label>Cover Image URL</label>
          <input name="coverImage" value={form.coverImage} onChange={handleChange} />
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
        <p className="text-muted">Available copies: {form.availableCopies}</p>
        <div className="form-actions">
          <button type="button" className="btn btn-outline" onClick={() => navigate('/admin/books')}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </DashboardLayout>
  );
};

export default EditBook;
