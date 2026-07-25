import { Routes, Route } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute/index.jsx'
import SignIn from './pages/SignIn/index.jsx'
import Home from './pages/Home/index.jsx'
import MovieDetails from './pages/MovieDetails/index.jsx'
import WatchLater from './pages/WatchLater/index.jsx'
import NotFound from './pages/NotFound/index.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<SignIn />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />

      <Route
        path="/movies/:id"
        element={
          <ProtectedRoute>
            <MovieDetails />
          </ProtectedRoute>
        }
      />

      <Route
        path="/watch-later"
        element={
          <ProtectedRoute>
            <WatchLater />
          </ProtectedRoute>
        }
      />

      <Route path="/not-found" element={<NotFound />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
