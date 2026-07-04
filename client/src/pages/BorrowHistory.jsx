import { useEffect, useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import { borrowAPI } from '../services/api';
import { useToast } from '../hooks/useToast';

const BorrowHistory = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [returning, setReturning] = useState(null);
  const { toast, showToast } = useToast();

  const fetchRecords = async () => {
    try {
      const { data } = await borrowAPI.getStudentBooks();
      setRecords(data.data);
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to load history', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchRecords(); }, []);

  const handleReturn = async (recordId) => {
    setReturning(recordId);
    try {
      await borrowAPI.returnBook(recordId);
      showToast('Book returned successfully!');
      fetchRecords();
    } catch (err) {
      showToast(err.response?.data?.message || 'Return failed', 'error');
    } finally {
      setReturning(null);
    }
  };

  return (
    <DashboardLayout title="Borrow History" toast={toast}>
      {loading ? (
        <LoadingSpinner />
      ) : records.length === 0 ? (
        <div className="empty-state card"><p>No borrow history yet.</p></div>
      ) : (
        <div className="table-wrapper card">
          <table className="data-table">
            <thead>
              <tr>
                <th>Book</th>
                <th>Author</th>
                <th>Issue Date</th>
                <th>Due Date</th>
                <th>Return Date</th>
                <th>Status</th>
                <th>Fine</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {records.map((r) => (
                <tr key={r._id}>
                  <td>{r.bookId?.title || 'N/A'}</td>
                  <td>{r.bookId?.author || 'N/A'}</td>
                  <td>{new Date(r.issueDate).toLocaleDateString()}</td>
                  <td>{new Date(r.dueDate).toLocaleDateString()}</td>
                  <td>{r.returnDate ? new Date(r.returnDate).toLocaleDateString() : '-'}</td>
                  <td><span className={`status-badge status-${r.status}`}>{r.status}</span></td>
                  <td>{r.fine ? `Rs.${r.fine}` : '-'}</td>
                  <td>
                    {['issued', 'overdue'].includes(r.status) && (
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => handleReturn(r._id)}
                        disabled={returning === r._id}
                      >
                        {returning === r._id ? 'Returning...' : 'Return'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
};

export default BorrowHistory;
