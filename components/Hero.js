import Link from 'next/link';

export default function Hero({ featured, companion }) {
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">A QUIET PLACE FOR LOUD THOUGHTS</p>
          <h1>
            얌전한 책장에,
            <br />
            <em>얌전하지 않은 생각들.</em>
          </h1>
          <p className="intro">
            다음 문장이 궁금해지는 책.
            <br />
            그리고 그 책을 가만두지 않는 서평을 만나보세요.
          </p>
          <a className="button" href="#shelf">
            책장 둘러보기 ↓
          </a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <span className="orbit">YOUR NEXT CHAPTER STARTS HERE</span>
          {[featured, companion].map((book, index) => (
            <div
              key={book.id}
              className={`hero-book hero-book-${index + 1}`}
              style={{ '--cover': book.color }}
            >
              <span>{book.author}</span>
              <b>{book.title}</b>
              <i>{book.genre}</i>
            </div>
          ))}
        </div>
      </section>

      <section className="editor-pick">
        <span className="pill">이번 주의 문제적 문장</span>
        <div>
          <p>{featured.headline}</p>
          <span>
            {featured.author}, 《{featured.title}》에 대한 편집실의 시선
          </span>
        </div>
        <Link
          href={`/books/${featured.id}`}
          className="round-link"
          aria-label={`${featured.title} 편집 서평 읽기`}
        >
          ↗
        </Link>
      </section>
    </>
  );
}
