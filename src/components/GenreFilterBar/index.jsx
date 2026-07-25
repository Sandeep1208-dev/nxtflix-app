import './index.css'

export default function GenreFilterBar({ genres, activeGenre, onSelect }) {
  const chips = ['All', ...genres]

  return (
    <div className="genre-bar" role="group" aria-label="Filter movies by genre">
      {chips.map((genre) => (
        <button
          key={genre}
          type="button"
          className={`genre-chip${activeGenre === genre ? ' genre-chip--active' : ''}`}
          onClick={() => onSelect(genre)}
          aria-pressed={activeGenre === genre}
        >
          {genre}
        </button>
      ))}
    </div>
  )
}
