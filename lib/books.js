import { books } from '@/data/books';

export async function getBooks() {
  'use cache';
  return books;
}

export async function getBook(id) {
  'use cache';
  return books.find((book) => book.id === Number(id)) ?? null;
}
