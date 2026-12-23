import { useEffect, useState } from "react";
import { getAllBooks, searchBooks } from "../api/bookApi";
import BookCard from "../components/BookCard";
import { ErrorMessage, LoadingMessage } from "../components/StatusMessage";

function Books() {
  const [books, setBooks] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadBooks = async () => {
    try {
      const data = await getAllBooks();
      setBooks(data);
    } catch {
      setError("Unable to load books. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadInitialBooks = async () => {
      try {
        const data = await getAllBooks();
        setBooks(data);
      } catch {
        setError("Unable to load books. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadInitialBooks();
  }, []);

  const handleBookSearch = async (event) => {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");

      if (!keyword.trim()) {
        await loadBooks();
        return;
      }

      const data = await searchBooks(keyword.trim());
      setBooks(data);
    } catch {
      setError("Unable to search books. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="books-page">
      <div className="books-header">
        <div>
          <h1>Explore Books</h1>
        </div>

        <form className="search-form" onSubmit={handleBookSearch}>
          <input
            type="text"
            placeholder="Search by title, author or category..."
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />

          <button type="submit">Search</button>
        </form>
      </div>

      {loading && <LoadingMessage>Loading books...</LoadingMessage>}

      <ErrorMessage>{error}</ErrorMessage>

      {!loading && !error && books.length === 0 && (
        <p className="status-message">No books found.</p>
      )}

      {!loading && !error && books.length > 0 && (
        <div className="books-grid">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Books;
