import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import BookCover from '@/components/BookCover';
import MyRecordNoSSR from '@/components/MyRecordNoSSR';
import StarRating from '@/components/StarRating';
import { getBook, getBooks } from '@/lib/books';

export async function generateStaticParams() {
  const books = await getBooks();
  return books.map((book) => ({ id: String(book.id) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const book = await getBook(id);
  if (!book) return { title: '없는 책' };
  return { title: book.title, description: book.intro };
}

export default function BookDetailPage({ params }) {
  return (
    <div className="detail">
      <Link href="/" className="back-link">
        ← 책장으로
      </Link>
      <Suspense fallback={<p className="notice">책을 불러오는 중...</p>}>
        <BookDetail params={params} />
      </Suspense>
    </div>
  );
}

async function BookDetail({ params }) {
  const { id } = await params;
  const book = await getBook(id);
  if (!book) notFound();

  const books = await getBooks();
  const searchUrl = `https://search.kyobobook.co.kr/search?keyword=${encodeURIComponent(book.title)}`;

  return (
    <article>
      <div className="detail-top">
        <BookCover book={book} />
        <div>
          <p className="card-meta">
            {book.genre} · {book.year}
          </p>
          <h1>{book.title}</h1>
          <p className="author">{book.author}</p>
          <p className="editor-rating">
            편집실 평점 <StarRating rating={book.rating} label="편집실 평점" />
          </p>
          <a href={searchUrl} target="_blank" rel="noopener noreferrer" className="source-link">
            교보문고에서 찾아보기 ↗
          </a>
        </div>
      </div>

      <section className="detail-section">
        <p className="eyebrow">ABOUT THE BOOK</p>
        <h2>이 책을 펼치기 전에</h2>
        <p>{book.intro}</p>
      </section>

      <section className="detail-section">
        <p className="eyebrow">EDITOR’S NOTE</p>
        <h2>{book.headline}</h2>
        <p className="quality">
          편집실이 작품의 주제에 빗대어 쓴 창작 문구이며, 실제 독자 평점이나 책 속 인용이 아닙니다.
        </p>
      </section>

      <MyRecordNoSSR key={book.id} bookId={book.id} initialBooks={books} />
    </article>
  );
}
