# 📚 나의 책장

읽은 책에 별점과 서평을 남기는 Next.js 책장입니다.

**배포 주소:** https://my-bookshelf-lemon-tau.vercel.app

## 실행

```bash
npm install
npm run dev      # 개발 서버: http://localhost:3000
npm run build    # 배포용 빌드
npm run start    # 빌드 결과 실행
```

## 기능

| 구분 | 내용 |
|---|---|
| 1주차 | 제목·저자 검색, 장르 탭, 읽음 토글, 결과 권수와 빈 화면 안내 |
| 2주차 | 통계 연동, 별점 수정, 책 추가·삭제, localStorage 저장 |
| 3주차 | 공통 Header, `/books/[id]` 상세와 404, `/api/books`, 메타데이터, 정적 생성 |
| 추가 | 내 서재, 내 서평, 정렬, 휴대폰 화면 대응 |

## 구조

```
app/          페이지와 API (/, /about, /books/[id], /api/books)
components/   화면 조각
data/         기본 도서 목록
lib/          데이터 조회(캐시)와 브라우저 저장
```

직접 추가한 책은 내 브라우저에만 있으므로 상세 페이지가 없습니다.
