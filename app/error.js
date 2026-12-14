'use client';

export default function Error({ retry }) {
  return (
    <div className="notice">
      <h1>문제가 생겼어요</h1>
      <p>잠시 후 다시 시도해 주세요.</p>
      <button type="button" className="button" onClick={() => retry()}>
        다시 시도
      </button>
    </div>
  );
}
