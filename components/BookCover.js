export default function BookCover({ book }) {
  return (
    <div className="book-cover" style={{ '--cover': book.color }}>
      <small>LIBRARY SELECTION</small>
      <strong>{book.title}</strong>
      <span>{book.author}</span>
    </div>
  );
}
