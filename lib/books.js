import { books } from '@/data/books';

export async function getBooks() {
  'use cache';
  return books;
}

export async function getBook(id) {
  'use cache';
  // Number(id)로 비교하면 '01', '1e0' 같은 주소도 통과하므로 문자열로 비교한다
  return books.find((book) => String(book.id) === id) ?? null;
}
