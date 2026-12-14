'use client';

import { useState } from 'react';
import { GENRES } from '@/lib/constants';

export default function BookForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [genre, setGenre] = useState(GENRES[0]);
  const canSubmit = title.trim() !== '';

  function handleSubmit(e) {
    e.preventDefault();
    if (!canSubmit) return;
    onAdd({ title: title.trim(), author: author.trim() || '작자 미상', genre });
    setTitle('');
    setAuthor('');
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <label>
        제목 (필수)
        <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={80} />
      </label>
      <label>
        저자
        <input value={author} onChange={(e) => setAuthor(e.target.value)} maxLength={40} />
      </label>
      <label>
        장르
        <select value={genre} onChange={(e) => setGenre(e.target.value)}>
          {GENRES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <button type="submit" className="button" disabled={!canSubmit}>
        책장에 추가
      </button>
    </form>
  );
}
