import Link from 'next/link';

export default function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="brand">
        📚 나의 책장
      </Link>
      <nav aria-label="주 메뉴">
        <Link href="/">책장</Link>
        <Link href="/about">소개</Link>
      </nav>
    </header>
  );
}
