import { Link } from 'react-router-dom'
import './index.css'

export default function MovieCarousel({ title, movies, direction = 'left' }) {
  if (!movies || movies.length === 0) return null

  const track = [...movies, ...movies]

  return (
    <section className="carousel" aria-label={title}>
      <h2 className="carousel__title">{title}</h2>
      <div className="carousel__viewport">
        <div
          className={`carousel__track carousel__track--${direction}`}
          style={{ '--item-count': movies.length }}
        >
          {track.map((movie, index) => (
            <Link
              to={`/movies/${movie.id}`}
              key={`${movie.id}-${index}`}
              className="carousel__item"
              tabIndex={0}
            >
              <img src={movie.poster} alt={movie.title} loading="lazy" />
              <div className="carousel__item-overlay">
                <p className="carousel__item-title">{movie.title}</p>
                <p className="carousel__item-meta">
                  {movie.genre} · ★ {movie.rating}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
