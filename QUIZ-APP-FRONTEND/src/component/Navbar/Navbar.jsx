import { Link } from 'react-router-dom';
import logoImg from '../../assets/react.svg'; // Replace with your quiz icon path


import { useAuth, useQuiz } from '../../context';
import { useNavigate } from 'react-router-dom';
import { Fragment } from 'react';



export const Navbar = ({route}) => {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const { quizDispatch } = useQuiz();
  const { authDispatch } = useAuth();

  const handleAuthClick = () => {
    if(token){
      localStorage.clear();
      quizDispatch({
        type:"QUIT"
      })
    }
    navigate("/auth/login")
  }


  const handleEndGameClick = () => {
    quizDispatch({
      type:"QUIT"
    })
    navigate("/")
  }

  const handleLougoutClick = () => {
    localStorage.removeItem("token");

    authDispatch({
      type:"LOGOUT"
    })
    navigate("/")
  }

  const handleSignUpClick = () => {
    navigate("/signup")
  }

  return (
    <nav className="navbar sm:navbar-expand bg-1 fg-2">
      <div className="container-fluid">
        {/* Brand Container with Responsive Image Side */}
        {
          route === "home" || route === "login" ? (<Link className="navbar-brand-wrapper" to="/">
            <img className="navbar-brand-logo" src={logoImg} alt="Quizify Logo" />
            <span className="navbar-brand-text">QUIZIFY</span>
              </Link>) :<div><img className="navbar-brand-logo" src={logoImg} alt="Quizify Logo" /> <span className="navbar-brand-text">QUIZIFY</span></div>
        }
        {
          route === "SignUp" && (
           <Fragment>
              <span className="nav-link" onClick={handleSignUpClick} >
                  SignUp
              </span>
            </Fragment>
          )
        }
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
        {/* Fixed tabIndex below */}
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
              
              {
                route === "home" && (
                  <Link className="nav-link" to="/auth/login" onClick={handleAuthClick}>
                    {token ? "Logout" : "Login"}
                  </Link>
                )
              }

              {
                route === "result" && (
                  <Fragment>


                    <span className="nav-link" onClick={handleEndGameClick} >
                      Home
                    </span>

                    <span className="nav-link" onClick={handleLougoutClick} >
                     Logout
                    </span>

                  </Fragment>
                )
              }
              
            </div>
          </div>
        </dialog>
      </div>
    </nav>
  );
};
