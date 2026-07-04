const BookCard = ({ book, onBorrow, onEdit, onDelete, showActions, borrowing }) => {
  const available = book.availableCopies > 0;

  return (
    <div className="book-card fade-in">
      <div className="book-card-cover">
        {book.coverImage ? (
          <img src={book.coverImage} alt={book.title} />
        ) : (
          <div className="book-card-placeholder">
            <span>Book</span>
          </div>
        )}
        <span className={`book-badge ${available ? 'available' : 'unavailable'}`}>
          {available ? `${book.availableCopies} available` : 'Unavailable'}
        </span>
      </div>
      <div className="book-card-body">
        <h3 className="book-card-title">{book.title}</h3>
        <p className="book-card-author">{book.author}</p>
        <p className="book-card-category">{book.category}</p>
        {book.isbn && <p className="book-card-isbn">ISBN: {book.isbn}</p>}
        {showActions && (
          <div className="book-card-actions">
            {onBorrow && (
              <button
                className="btn btn-primary btn-sm"
                onClick={() => onBorrow(book._id)}
                disabled={!available || borrowing}
              >
                {borrowing ? 'Borrowing...' : 'Borrow'}
              </button>
            )}
            {onEdit && (
              <button className="btn btn-outline btn-sm" onClick={() => onEdit(book._id)}>
                Edit
              </button>
            )}
            {onDelete && (
              <button className="btn btn-danger btn-sm" onClick={() => onDelete(book._id)}>
                Delete
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookCard;
