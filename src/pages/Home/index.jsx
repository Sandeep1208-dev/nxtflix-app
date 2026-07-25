import { useMemo, useState } from 'react'
import Header from '../../components/Header/index.jsx'
import MovieCarousel from '../../components/MovieCarousel/index.jsx'
import GenreFilterBar from '../../components/GenreFilterBar/index.jsx'
import MovieCard from '../../components/MovieCard/index.jsx'
import movies, { GENRES } from '../../data/movies.js'
import './index.css'

export default function Home() {
  const [activeGenre, setActiveGenre] = useState('All')

  const trending = useMemo(
    () => [...movies].sort((a, b) => Number(b.rating) - Number(a.rating)).slice(0, 16),
    [],
  )

  const freshReleases = useMemo(
    () => movies.filter((movie) => movie.year >= 2015).slice(0, 16),
    [],
  )

  const filteredMovies = useMemo(() => {
    if (activeGenre === 'All') return movies
    return movies.filter((movie) => movie.genre === activeGenre)
  }, [activeGenre])

  return (
    <div className="home">
      <Header />

      <section className="hero">
        <div className="hero__inner container">
          <h1 className="hero__title">Discover your next favourite</h1>
          <p className="hero__subtitle">
            Browse {movies.length} movies across every genre and build your own Watch Later
            list — saved right here in your browser.
          </p>
        </div>
      </section>

      <MovieCarousel title="Trending Now" movies={trending} direction="left" />
      <MovieCarousel title="Fresh Releases" movies={freshReleases} direction="right" />

      <section className="home__catalog container">
        <h2 className="home__catalog-title">Browse the catalog</h2>
        <GenreFilterBar genres={GENRES} activeGenre={activeGenre} onSelect={setActiveGenre} />

        {filteredMovies.length === 0 ? (
          <p className="home__empty">No movies found for this genre.</p>
        ) : (
          <div className="home__grid">
            {filteredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
