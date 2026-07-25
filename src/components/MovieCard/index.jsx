import { Link } from 'react-router-dom'
import './index.css'

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movies/${movie.id}`} className="movie-card">
      <div className="movie-card__poster-wrap">
        <img
          src={movie.poster}
          alt={movie.title}
          className="movie-card__poster"
          loading="lazy"
        />
        <span className="movie-card__rating">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true">
            <path d="M12 2l2.9 6.26 6.9.6-5.2 4.6 1.6 6.76L12 16.9l-6.2 3.32 1.6-6.76-5.2-4.6 6.9-.6z" />
          </svg>
          {movie.rating}
        </span>
        <div className="movie-card__overlay">
          <svg viewBox="0 0 24 24" width="40" height="40" fill="currentColor" aria-hidden="true">
            <circle cx="12" cy="12" r="11" fillOpacity="0.35" />
            <path d="M10 8.5l6 3.5-6 3.5z" fill="#fff" />
          </svg>
        </div>
      </div>
      <h3 className="movie-card__title">{movie.title}</h3>
      <p className="movie-card__meta">
        {movie.genre} · {movie.year} · {movie.duration}
      </p>
    </Link>
  )
}
