'use client';

import dynamic from 'next/dynamic';

// localStorage를 쓰므로 브라우저에서만 그린다
const BookShelfNoSSR = dynamic(() => import('./BookShelf'), {
  ssr: false,
  loading: () => <p className="notice">책장을 불러오는 중...</p>,
});

export default BookShelfNoSSR;
