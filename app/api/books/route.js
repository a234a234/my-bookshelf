import { getBooks } from '@/lib/books';

// GET /api/books, GET /api/books?genre=it
export async function GET(request) {
  const genre = request.nextUrl.searchParams.get('genre');
  const books = await getBooks();

  if (!genre) return Response.json(books);

  const wanted = genre.toLowerCase();
  return Response.json(books.filter((book) => book.genre.toLowerCase() === wanted));
}
