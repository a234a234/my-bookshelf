'use client';

import dynamic from 'next/dynamic';

const MyRecordNoSSR = dynamic(() => import('./MyRecord'), {
  ssr: false,
  loading: () => <p className="notice">내 기록을 불러오는 중...</p>,
});

export default MyRecordNoSSR;
