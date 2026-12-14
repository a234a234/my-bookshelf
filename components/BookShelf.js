'use client';

import { useState } from 'react';
import BookCard from './BookCard';
import BookForm from './BookForm';
import ShelfStats from './ShelfStats';
import { CUSTOM_COLORS, GENRES } from '@/lib/constants';
import { withDefaults } from '@/lib/storage';
import { useBooks } from '@/lib/useBooks';

const VIEWS = [
  { key: 'all', label: '도서 둘러보기' },
  { key: 'saved', label: '내 서재' },
  { key: 'reviews', label: '내 서평' },
];

const matchesView = (book, view) =>
  view === 'all' || (view === 'saved' && book.saved) || (view === 'reviews' && book.review);

export default function BookShelf({ initialBooks }) {
  const [books, setBooks] = useBooks(initialBooks);
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('전체');
  const [view, setView] = useState('all');
  const [sort, setSort] = useState('default');
  const [isFormOpen, setIsFormOpen] = useState(false);

  function updateBook(id, change) {
    setBooks((current) =>
      current.map((book) => (book.id === id ? { ...book, ...change(book) } : book))
    );
  }

  const toggleRead = (id) => updateBook(id, (book) => ({ isRead: !book.isRead }));
  const toggleSaved = (id) => updateBook(id, (book) => ({ saved: !book.saved }));
  const changeRating = (id, rating) => updateBook(id, () => ({ rating }));

  function addBook(input) {
    const id = Date.now();
    const newBook = {
      ...withDefaults(input),
      id,
      rating: 0,
      color: CUSTOM_COLORS[id % CUSTOM_COLORS.length],
      isCustom: true,
    };
    setBooks((current) => [...current, newBook]);
    // 방금 추가한 책이 보이도록 필터를 풀어 준다
    setView('all');
    setGenre('전체');
    setQuery('');
  }

  function removeBook(target) {
    if (!window.confirm(`《${target.title}》을(를) 책장에서 삭제할까요?`)) return;
    setBooks((current) => current.filter((book) => book.id !== target.id));
  }

  function restoreBooks() {
    setBooks((current) => [
      ...initialBooks.map(
        (original) => current.find((book) => book.id === original.id) ?? withDefaults(original)
      ),
      ...current.filter((book) => book.isCustom),
    ]);
  }

  const keyword = query.trim().toLowerCase();
  const visibleBooks = books
    .filter((book) => matchesView(book, view))
    .filter((book) => genre === '전체' || book.genre === genre)
    .filter((book) => `${book.title} ${book.author}`.toLowerCase().includes(keyword));

  if (sort === 'rating') visibleBooks.sort((a, b) => b.rating - a.rating);
  if (sort === 'title') visibleBooks.sort((a, b) => a.title.localeCompare(b.title, 'ko'));

  const hasRemoved = initialBooks.some(
    (original) => !books.some((book) => book.id === original.id)
  );

  return (
    <>
      <ShelfStats books={books} />

      <div className="view-tabs">
        {VIEWS.map((item) => (
          <button
            key={item.key}
            type="button"
            className={view === item.key ? 'active' : ''}
            onClick={() => setView(item.key)}
            aria-pressed={view === item.key}
          >
            {item.label}
            <span>{books.filter((book) => matchesView(book, item.key)).length}</span>
          </button>
        ))}
      </div>

      <div className="toolbar">
        <div className="genre-tabs">
          {['전체', ...GENRES].map((item) => (
            <button
              key={item}
              type="button"
              className={genre === item ? 'tab active' : 'tab'}
              onClick={() => setGenre(item)}
              aria-pressed={genre === item}
            >
              {item}
            </button>
          ))}
        </div>
        <input
          type="search"
          className="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="제목이나 저자로 찾아보세요"
          aria-label="도서 검색"
        />
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="도서 정렬">
          <option value="default">편집실 추천순</option>
          <option value="rating">별점 높은순</option>
          <option value="title">제목순</option>
        </select>
      </div>

      <div className="list-header">
        <p aria-live="polite">{visibleBooks.length}권의 책</p>
        <div>
          {hasRemoved && (
            <button type="button" className="text-button" onClick={restoreBooks}>
              삭제한 기본 도서 되돌리기
            </button>
          )}
          <button
            type="button"
            className="button secondary"
            onClick={() => setIsFormOpen((open) => !open)}
            aria-expanded={isFormOpen}
          >
            {isFormOpen ? '닫기' : '+ 책 추가'}
          </button>
        </div>
      </div>

      {isFormOpen && <BookForm onAdd={addBook} />}

      {visibleBooks.length > 0 ? (
        <div className="book-grid">
          {visibleBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onToggleRead={toggleRead}
              onToggleSaved={toggleSaved}
              onChangeRating={changeRating}
              onRemove={removeBook}
            />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h3>아직 이 책장은 비어 있어요.</h3>
          <p>다른 검색어를 입력하거나 마음에 드는 책을 담아보세요.</p>
          <button
            type="button"
            className="button"
            onClick={() => {
              setView('all');
              setGenre('전체');
              setQuery('');
            }}
          >
            전체 도서 보기
          </button>
        </div>
      )}
    </>
  );
}
