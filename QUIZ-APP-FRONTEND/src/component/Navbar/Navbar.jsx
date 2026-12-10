import { Link, useNavigate } from 'react-router-dom';
import { Fragment, useState, useEffect } from 'react';
import logoImg from '../../assets/react.svg'; // Replace with your quiz icon path
import { useAuth, useQuiz } from '../../context';
import './Navbar.css';

export const Navbar = ({ route }) => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const { quizDispatch } = useQuiz();
  const { authDispatch } = useAuth();

  // Theme state (persists in localStorage)
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-theme');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((prevMode) => !prevMode);
  };

  const handleAuthClick = () => {
    if (token) {
      localStorage.clear();
      quizDispatch({ type: 'QUIT' });
    }
    navigate('/auth/login');
  };

  const handleEndGameClick = () => {
    quizDispatch({ type: 'QUIT' });
    navigate('/');
  };

  const handleLougoutClick = () => {
    localStorage.removeItem('token');
    authDispatch({ type: 'LOGOUT' });
    navigate('/');
  };

  const handleSignUpClick = () => {
    navigate('/signup');
  };

  return (
    <nav className="navbar sm:navbar-expand bg-1 fg-2">
      <div className="container-fluid">
        {/* Brand Container */}
        {route === 'home' || route === 'login' ? (
          <Link className="navbar-brand-wrapper" to="/">
            <img className="navbar-brand-logo" src={logoImg} alt="Quizify Logo" />
            <span className="navbar-brand-text">QUIZIFY</span>
          </Link>
        ) : (
          <div className="navbar-brand-wrapper">
            <img className="navbar-brand-logo" src={logoImg} alt="Quizify Logo" />
            <span className="navbar-brand-text">QUIZIFY</span>
          </div>
        )}

        <button
          className="btn-icon navbar-toggler"
          type="button"
          data-bs-toggle="drawer"
          data-bs-target="#navbarNavAltMarkup"
          aria-controls="navbarNavAltMarkup"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" aria-hidden="true"></span>
        </button>

        <dialog
          className="drawer drawer-end"
          tabIndex="-1"
          id="navbarNavAltMarkup"
          aria-labelledby="navbarNavAltMarkupLabel"
        >
          <div className="drawer-header">
            <h5 className="drawer-title" id="navbarNavAltMarkupLabel">
              Menu
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="drawer"
              aria-label="Close"
            ></button>
          </div>

          <div className="drawer-body">
            <div className="nav nav-pills navbar-nav">
              {/* Dark / Light Theme Toggle Button */}
              <button
                type="button"
                className="theme-toggle-btn"
                onClick={toggleTheme}
                aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {darkMode ? (
                  /* Sun Icon for Light Mode */
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="5"></circle>
                    <line x1="12" y1="1" x2="12" y2="3"></line>
                    <line x1="12" y1="21" x2="12" y2="23"></line>
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                    <line x1="1" y1="12" x2="3" y2="12"></line>
                    <line x1="21" y1="12" x2="23" y2="12"></line>
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                  </svg>
                ) : (
                  /* Moon Icon for Dark Mode */
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                  </svg>
                )}
              </button>

              {route === 'SignUp' && (
                <span className="nav-link" onClick={handleSignUpClick}>
                  SignUp
                </span>
              )}

              {route === 'home' && (
                <Link className="nav-link" to="/auth/login" onClick={handleAuthClick}>
                  {token ? 'Logout' : 'Login'}
                </Link>
              )}

              {route === 'result' && (
                <Fragment>
                  <span className="nav-link" onClick={handleEndGameClick}>
                    Home
                  </span>
                  <span className="nav-link" onClick={handleLougoutClick}>
                    Logout
                  </span>
                </Fragment>
              )}
            </div>
          </div>
        </dialog>
      </div>
    </nav>
  );
};
