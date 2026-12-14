'use client';

import { useState } from 'react';

export default function ReviewForm({ review, onSave, onDelete }) {
  const [title, setTitle] = useState(review?.title ?? '');
  const [body, setBody] = useState(review?.body ?? '');
  const canSubmit = title.trim() !== '' && body.trim() !== '';

  function handleSubmit(e) {
    e.preventDefault();
    if (!canSubmit) return;
    onSave({ title: title.trim(), body: body.trim() });
  }

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      <label>
        서평 제목
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={100}
          placeholder="당신만의 한 문장으로 시작해보세요"
        />
      </label>
      <label>
        서평 본문
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={5}
          maxLength={2000}
          placeholder="어떤 장면이 남았나요? 생각을 자유롭게 적어주세요."
        />
      </label>
      <div className="form-actions">
        <button type="submit" className="button" disabled={!canSubmit}>
          {review ? '서평 수정하기' : '서평 남기기'}
        </button>
        {review && (
          <button type="button" className="text-button danger" onClick={onDelete}>
            내 서평 삭제
          </button>
        )}
      </div>
    </form>
  );
}
