'use client';

import { useMemo, useSyncExternalStore } from 'react';
import {
  loadBooks,
  readRaw,
  restoreRemoved,
  serializeBooks,
  subscribe,
  writeRaw,
} from './storage';

// useState처럼 [books, setBooks]에 되돌리기 함수를 더해 돌려주지만, 원본은 localStorage 하나뿐이다.
// Next.js는 링크로 이동해도 이전 화면의 state를 남겨 두기 때문에,
// 화면마다 사본을 두면 목록과 상세 페이지의 기록이 어긋난다.
export function useBooks(seed) {
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  const books = useMemo(() => loadBooks(seed, raw), [seed, raw]);

  function setBooks(update) {
    const current = readRaw();
    const next = update(loadBooks(seed, current));
    writeRaw(serializeBooks(next, seed, current));
  }

  function restoreBooks(ids) {
    writeRaw(restoreRemoved(readRaw(), ids));
  }

  return [books, setBooks, restoreBooks];
}
