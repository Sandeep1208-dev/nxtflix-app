import { useParams, useNavigate, Navigate } from 'react-router-dom'
import Header from '../../components/Header/index.jsx'
import movies from '../../data/movies.js'
import { useWatchLater } from '../../context/WatchLaterContext.jsx'
import './index.css'

export default function MovieDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isInWatchLater, toggleWatchLater } = useWatchLater()

  const movie = movies.find((item) => String(item.id) === String(id))

  if (!movie) {
    return <Navigate to="/not-found" replace />
  }

  const saved = isInWatchLater(movie.id)

  return (
    <div className="details">
      <Header />

      <section
        className="details__backdrop"
        style={{ backgroundImage: `url(${movie.backdrop})` }}
      >
        <div className="details__backdrop-fade" />
      </section>

      <div className="details__content container">
        <button type="button" className="details__back" onClick={() => navigate(-1)}>
          ← Go Back
        </button>

        <div className="details__body">
          <img src={movie.poster} alt={movie.title} className="details__poster" />

          <div className="details__info">
            <h1 className="details__title">{movie.title}</h1>

            <div className="details__meta">
              <span className="details__genre-tag">{movie.genre}</span>
              <span>{movie.year}</span>
              <span>{movie.duration}</span>
              <span className="details__rating">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
                  <path d="M12 2l2.9 6.26 6.9.6-5.2 4.6 1.6 6.76L12 16.9l-6.2 3.32 1.6-6.76-5.2-4.6 6.9-.6z" />
                </svg>
                {movie.rating}
              </span>
            </div>

            <p className="details__overview">{movie.overview}</p>

            <button
              type="button"
              className={`details__watchlater${saved ? ' details__watchlater--active' : ''}`}
              onClick={() => toggleWatchLater(movie)}
            >
              {saved ? '✓ Added to Watch Later' : '+ Watch Later'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
