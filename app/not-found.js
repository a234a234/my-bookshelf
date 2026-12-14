import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="notice">
      <h1>그 책은 책장에 없어요</h1>
      <p>주소를 다시 확인해 주세요.</p>
      <Link href="/" className="button">
        책장으로 돌아가기
      </Link>
    </div>
  );
}
