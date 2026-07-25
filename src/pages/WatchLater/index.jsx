import { Link } from 'react-router-dom'
import Header from '../../components/Header/index.jsx'
import MovieCard from '../../components/MovieCard/index.jsx'
import { useWatchLater } from '../../context/WatchLaterContext.jsx'
import './index.css'

export default function WatchLater() {
  const { watchLater } = useWatchLater()

  return (
    <div className="watchlater">
      <Header />

      <div className="watchlater__content container">
        <h1 className="watchlater__title">Watch Later</h1>

        {watchLater.length === 0 ? (
          <div className="watchlater__empty">
            <p>Your Watch Later list is empty.</p>
            <Link to="/" className="watchlater__browse">
              Browse Movies
            </Link>
          </div>
        ) : (
          <div className="watchlater__grid">
            {watchLater.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
