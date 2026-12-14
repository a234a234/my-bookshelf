export const metadata = {
  title: '소개',
};

export default function AboutPage() {
  return (
    <article className="about">
      <p className="eyebrow">BETWEEN THE LINES</p>
      <h1>책은 한 권이어도, 감상은 하나일 필요 없으니까.</h1>
      <p>
        나의 책장은 읽고 싶은 책을 담고, 별점을 남기고, 나만의 문장으로 서평을 쓰는 작은
        도서관입니다.
      </p>
      <ul>
        <li>제목·저자 검색과 장르 탭으로 책 찾기</li>
        <li>읽음 상태와 별점을 바꾸면 통계가 바로 갱신</li>
        <li>직접 책 추가하고 삭제하기</li>
        <li>모든 기록은 내 브라우저에만 저장</li>
      </ul>
      <p>
        도서 데이터는 <a href="/api/books">/api/books</a>에서 JSON으로도 볼 수 있습니다.
      </p>
    </article>
  );
}
