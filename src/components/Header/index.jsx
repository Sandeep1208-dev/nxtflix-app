import { Link, useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import { useWatchLater } from '../../context/WatchLaterContext.jsx'
import './index.css'

export default function Header() {
  const navigate = useNavigate()
  const { watchLater } = useWatchLater()

  function handleLogout() {
    Cookies.remove('jwt_token')
    navigate('/login')
  }

  return (
    <header className="header">
      <div className="header__inner container">
        <Link to="/" className="header__logo" aria-label="Nxtflix home">
          NXT<span>FLIX</span>
        </Link>

        <nav className="header__nav" aria-label="Primary">
          <Link to="/" className="header__link">
            Home
          </Link>
          <Link to="/watch-later" className="header__link header__link--watchlater">
            Watch Later
            {watchLater.length > 0 && (
              <span className="header__badge">{watchLater.length}</span>
            )}
          </Link>
          <button type="button" className="header__logout" onClick={handleLogout}>
            Logout
          </button>
        </nav>
      </div>
    </header>
  )
}
