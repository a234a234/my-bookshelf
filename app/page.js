import BookShelfNoSSR from '@/components/BookShelfNoSSR';
import Hero from '@/components/Hero';
import { getBooks } from '@/lib/books';

export default async function Home() {
  const books = await getBooks();

  return (
    <>
      <Hero featured={books[0]} companion={books[6]} />
      <section id="shelf" className="shelf">
        <p className="eyebrow">FIND YOUR NEXT READ</p>
        <h2>오늘, 어떤 책을 펼칠까요?</h2>
        <BookShelfNoSSR initialBooks={books} />
      </section>
    </>
  );
}
