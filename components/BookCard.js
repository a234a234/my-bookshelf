import Link from 'next/link';
import BookCover from './BookCover';
import StarRating from './StarRating';

export default function BookCard({ book, onToggleRead, onToggleSaved, onChangeRating, onRemove }) {
  const href = `/books/${book.id}`;

  return (
    <article className="book-card">
      <div className="cover-area">
        {/* 직접 추가한 책은 서버가 알 수 없어서 상세 페이지가 없다 */}
        {book.isCustom ? (
          <BookCover book={book} />
        ) : (
          <Link href={href} tabIndex={-1} aria-hidden="true">
            <BookCover book={book} />
          </Link>
        )}
        <button
          type="button"
          className={book.saved ? 'bookmark selected' : 'bookmark'}
          onClick={() => onToggleSaved(book.id)}
          aria-label={`${book.title} 내 서재에 담기`}
          aria-pressed={book.saved}
        >
          {book.saved ? '✓' : '+'}
        </button>
      </div>

      <p className="card-meta">
        {book.genre}
        {book.year ? ` · ${book.year}` : ''}
        {book.isCustom && <span className="badge">내가 추가</span>}
        {book.rating === 5 && <span className="badge best">BEST</span>}
        {book.review && <span className="badge">서평 있음</span>}
      </p>
      <h3 className="book-name">
        {book.isCustom ? book.title : <Link href={href}>{book.title}</Link>}
      </h3>
      <p className="author">{book.author}</p>
      {book.headline && <p className="review-hook">{book.headline}</p>}

      <div className="card-footer">
        <StarRating
          rating={book.rating}
          onChange={(rating) => onChangeRating(book.id, rating)}
          label={`${book.title} 별점`}
        />
        <div className="card-actions">
          <button
            type="button"
            className={book.isRead ? 'read-toggle done' : 'read-toggle'}
            onClick={() => onToggleRead(book.id)}
          >
            {book.isRead ? '✅ 다 읽음' : '📖 읽는 중'}
          </button>
          <button
            type="button"
            className="text-button danger"
            onClick={() => onRemove(book)}
            aria-label={`${book.title} 삭제`}
          >
            삭제
          </button>
        </div>
      </div>
    </article>
  );
}
