'use client';

import { useState } from 'react';
import ReviewForm from './ReviewForm';
import StarRating from './StarRating';
import { withDefaults } from '@/lib/storage';
import { useBooks } from '@/lib/useBooks';

// 상세 페이지에서 "내 기록"(별점·읽음·서재·서평)을 다루는 영역
export default function MyRecord({ bookId, initialBooks }) {
  const [books, setBooks] = useBooks(initialBooks);
  const [message, setMessage] = useState('');
  const mine = books.find((book) => book.id === bookId);

  function update(change, notice = '') {
    setBooks((current) =>
      current.map((book) => (book.id === bookId ? { ...book, ...change } : book))
    );
    setMessage(notice);
  }

  function restore() {
    const original = initialBooks.find((book) => book.id === bookId);
    setBooks((current) => [...current, withDefaults(original)]);
  }

  if (!mine) {
    return (
      <section className="detail-section">
        <p>책장에서 삭제한 책입니다.</p>
        <button type="button" className="button" onClick={restore}>
          책장에 다시 담기
        </button>
      </section>
    );
  }

  function deleteReview() {
    if (!window.confirm('이 책에 남긴 내 서평을 삭제할까요?')) return;
    update({ review: null }, '서평을 삭제했어요.');
  }

  return (
    <section className="detail-section">
      <p className="eyebrow">YOUR OWN WORDS</p>
      <h2>이 책은 당신에게 어땠나요?</h2>

      <div className="record-actions">
        <StarRating rating={mine.rating} onChange={(rating) => update({ rating })} label="내 별점" />
        <button
          type="button"
          className={mine.isRead ? 'read-toggle done' : 'read-toggle'}
          onClick={() => update({ isRead: !mine.isRead })}
        >
          {mine.isRead ? '✅ 다 읽음' : '📖 읽는 중'}
        </button>
        <button
          type="button"
          className="button secondary"
          onClick={() => update({ saved: !mine.saved })}
          aria-pressed={mine.saved}
        >
          {mine.saved ? '✓ 내 서재에 저장됨' : '+ 내 서재에 담기'}
        </button>
      </div>

      <ReviewForm
        key={mine.review ? 'edit' : 'new'}
        review={mine.review}
        onSave={(review) => update({ review }, '서평을 저장했어요.')}
        onDelete={deleteReview}
      />
      <p className="form-message" role="status">
        {message}
      </p>

      {mine.review && (
        <div className="my-review">
          <h3>{mine.review.title}</h3>
          <p>{mine.review.body}</p>
        </div>
      )}
    </section>
  );
}
