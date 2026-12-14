// onChange가 있으면 누를 수 있는 별점, 없으면 보여주기만 하는 별점.
export default function StarRating({ rating, onChange, label = '별점' }) {
  const stars = [1, 2, 3, 4, 5];

  if (!onChange) {
    return (
      <span className="stars" role="img" aria-label={`${label} 5점 중 ${rating}점`}>
        {stars.map((n) => (
          <span key={n} className={n <= rating ? 'star on' : 'star'}>
            ★
          </span>
        ))}
      </span>
    );
  }

  return (
    <span className="stars" role="group" aria-label={label}>
      {stars.map((n) => (
        <button
          key={n}
          type="button"
          className={n <= rating ? 'star on' : 'star'}
          onClick={() => onChange(n)}
          aria-label={`${label} ${n}점`}
          aria-pressed={n === rating}
        >
          ★
        </button>
      ))}
    </span>
  );
}
