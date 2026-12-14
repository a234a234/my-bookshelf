export default function ShelfStats({ books }) {
  // 통계는 state로 만들지 않고 books에서 계산한다 (파생 데이터)
  const total = books.length;
  const done = books.filter((book) => book.isRead).length;
  const progress = total === 0 ? 0 : Math.round((done / total) * 100);
  const best = books.filter((book) => book.rating === 5);

  return (
    <section className="stats" aria-label="독서 통계">
      <dl>
        <div>
          <dt>전체</dt>
          <dd>{total}권</dd>
        </div>
        <div>
          <dt>다 읽은 책</dt>
          <dd>{done}권</dd>
        </div>
        <div>
          <dt>독서 진행률</dt>
          <dd>{progress}%</dd>
        </div>
      </dl>
      <progress value={progress} max={100} aria-label="독서 진행률" />
      <p>
        ⭐ 별점 5점 추천:{' '}
        {best.length > 0
          ? best.map((book) => book.title).join(', ')
          : '아직 없어요. 책에 별점을 남겨보세요.'}
      </p>
    </section>
  );
}
