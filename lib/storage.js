// 브라우저(localStorage) 저장 담당.
// 책 전체가 아니라 "내가 바꾼 것"만 저장해서, 기본 도서 정보가 갱신되어도 반영되게 한다.
const STORAGE_KEY = 'my-bookshelf-v1';

const listeners = new Set();
// 저장에 실패했을 때(용량 초과, 차단 등) 이번 방문 동안만 메모리에 보관
let unsaved = null;

export function subscribe(listener) {
  listeners.add(listener);
  window.addEventListener('storage', listener); // 다른 탭에서 바꾼 경우
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

export function readRaw() {
  if (unsaved !== null) return unsaved;
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function writeRaw(raw) {
  try {
    localStorage.setItem(STORAGE_KEY, raw);
    unsaved = null;
  } catch (error) {
    console.warn('책장을 저장하지 못했습니다.', error);
    unsaved = raw;
  }
  listeners.forEach((listener) => listener());
}

const isObject = (value) => value !== null && typeof value === 'object';
const isRating = (value) => Number.isInteger(value) && value >= 0 && value <= 5;
const isReview = (value) =>
  isObject(value) && typeof value.title === 'string' && typeof value.body === 'string';

export function withDefaults(book) {
  return { ...book, isRead: false, saved: false, review: null, isCustom: false };
}

function cleanMark(mark) {
  if (!isObject(mark)) return {};
  const result = {};
  if (typeof mark.isRead === 'boolean') result.isRead = mark.isRead;
  if (typeof mark.saved === 'boolean') result.saved = mark.saved;
  if (isRating(mark.rating)) result.rating = mark.rating;
  if (isReview(mark.review)) result.review = mark.review;
  return result;
}

function isCustomBook(book) {
  return (
    isObject(book) &&
    Number.isFinite(book.id) &&
    typeof book.title === 'string' &&
    typeof book.author === 'string' &&
    typeof book.genre === 'string'
  );
}

function parse(raw) {
  try {
    const data = JSON.parse(raw);
    return isObject(data) ? data : {};
  } catch (error) {
    console.warn('저장한 책장을 불러오지 못했습니다.', error);
    return {};
  }
}

export function loadBooks(seed, raw) {
  const data = parse(raw);
  const marks = isObject(data.marks) ? data.marks : {};
  const removed = Array.isArray(data.removed) ? data.removed : [];
  const added = Array.isArray(data.added) ? data.added.filter(isCustomBook) : [];

  const defaults = seed
    .filter((book) => !removed.includes(book.id))
    .map((book) => ({ ...withDefaults(book), ...cleanMark(marks[book.id]) }));

  const custom = added.map((book) => ({
    ...book,
    ...withDefaults(book),
    ...cleanMark(book),
    rating: isRating(book.rating) ? book.rating : 0,
    isCustom: true,
  }));

  return [...defaults, ...custom];
}

export function serializeBooks(books, seed, previousRaw) {
  const previous = parse(previousRaw).marks;
  const marks = {};
  const removed = [];

  for (const original of seed) {
    const book = books.find((item) => item.id === original.id);
    if (!book) {
      removed.push(original.id);
      // 되돌릴 수 있도록, 삭제한 책의 기록은 남겨 둔다
      if (isObject(previous) && previous[original.id]) marks[original.id] = previous[original.id];
      continue;
    }
    marks[book.id] = {
      isRead: book.isRead,
      saved: book.saved,
      review: book.review,
      ...(book.rating !== original.rating && { rating: book.rating }),
    };
  }

  const added = books.filter((book) => book.isCustom);

  return JSON.stringify({ marks, removed, added });
}

// 삭제한 기본 도서를 되돌린다. ids를 생략하면 전부 되돌린다.
export function restoreRemoved(raw, ids) {
  const data = parse(raw);
  const removed = Array.isArray(data.removed) ? data.removed : [];
  return JSON.stringify({ ...data, removed: ids ? removed.filter((id) => !ids.includes(id)) : [] });
}
