import {  useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Query from "./Query";
import { GET_ALL_MODULES_WITH_TITLE_AND_SLUG } from "../../utils/queries";
import logo from "../../../public/images/logo/acme-invest-logo.svg";
import { useUser } from "../../context/useUser";
import Skeleton from "react-loading-skeleton";
import { UserInitials } from "../../utils/userInitials";
import { logError, logInfo } from "../../utils/logging";

const Navbar = () => {
  const [menuToggle, setMenuToggle] = useState(false);
  const [headerFiexd, setHeaderFiexd] = useState(false);
  const navigate = useNavigate();

  const { user } = useUser();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const toggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
      setHeaderFiexd(true);
    } else {
      setHeaderFiexd(false);
    }
  });

  const handleQueryError = (error: any) => {
    console.error(`An error occurred while fetching all modules: ${error.message}`);
    logError(`An error occurred while fetching all modules :${error} `, "Navbar.tsx", "handleQueryError");
    // toast.error(`An error occurred while fetching the latest blogs: ${error.message}`, { id: "fetch-latest-blogs-error" });
  };

  function redirectToLogin() {
    navigate("/sign-in");
  }

  function redirectToSignUp() {
    navigate("/sign-up");
  }

  function redirectToProfile() {
    navigate("/profile");
  }

  async function onLogout() {
    await logInfo(`user logged out. user id : ${user.id}`, "Navbar.tsx", "onLogout");
    localStorage.clear();
    window.location.reload();
  }


  return (
    <header className={`header-section ${headerFiexd ? "header-fixed fadeInUp" : ""}`}>
      <div className="header-bottom">
        <div className="container">
          <div className="header-wrapper">
            <div className="logo">
              <Link to="/home">
                <img src={logo} alt="logo" />
              </Link>
            </div>

            {!menuToggle && (
              <div className="menu">
                <ul className={`lab-ul-og ${menuToggle ? "active" : ""}`}>
                  <li>
                    <NavLink to="/home">Home</NavLink>
                  </li>
                  <li>
                    <NavLink to="/dashboard">
                      Market Mindset Tool{" "}
                      <span
                        style={{
                          position: "absolute",
                          top: "3px",
                          right: "-8px",
                          backgroundColor: "#007bff",
                          color: "white",
                          fontSize: "8px",
                          padding: "2px 6px",
                          borderRadius: "10px",
                          fontWeight: "bold",
                        }}
                      >
                        BETA
                      </span>
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/blogs">Blogs</NavLink>
                  </li>
                  <li className="menu-item-has-children">
                    <NavLink to="/library">Learn</NavLink>
                    <Query query={GET_ALL_MODULES_WITH_TITLE_AND_SLUG} onError={handleQueryError} loadingComponent={<></>}>
                      {({ data }) => {
                        if (data.modules.length > 0) {
                          return (
                            <ul className="lab-ul dropdown-menu">
                              {data.modules.map((res: any, i: number) => {
                                return (
                                  <li key={i}>
                                    <NavLink to={`/library/${res.slug}`}>{res.title}</NavLink>
                                  </li>
                                );
                              })}
                            </ul>
                          );
                        } else {
                          return <></>;
                        }
                      }}
                    </Query>
                  </li>
                </ul>
              </div>
            )}
            <div className="menu-area">
              {menuToggle && (
                <div className="menu">
                  <ul className={`lab-ul ${menuToggle ? "active" : ""}`}>
                    <li>
                      <NavLink to="/">Home</NavLink>
                    </li>
                    <li>
                      <NavLink to="/dashboard">
                        <span>Market Mindset Tool</span>
                        <span
                          style={{
                            backgroundColor: "#007bff",
                            color: "#fff",
                            fontSize: "10px",
                            marginLeft: "5px",
                            padding: "2px 8px",
                            borderRadius: "12px",
                            fontWeight: "bold",
                            lineHeight: "1",
                            position: "relative",
                            top: "-8px", // pushes it slightly upwards
                          }}
                        >
                          BETA
                        </span>
                      </NavLink>
                    </li>

                    <li>
                      <NavLink to="/library">Learn</NavLink>
                    </li>
                    <li>
                      <NavLink to="/blogs">Blogs</NavLink>
                    </li>
                  </ul>
                </div>
              )}
              <div className=" d-flex gap-3 justify-content-center align-items-center">
                <div className={`header-bar d-lg-none ${menuToggle ? "active" : ""}`} onClick={() => setMenuToggle(!menuToggle)}>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                {!user.isLoggedIn && (
                  <div
                    className="mobileViewUserIcon"
                    style={{
                      height: "44px",
                      width: "44px",
                      cursor: "pointer",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      marginBottom: "5px",
                    }}
                    onClick={redirectToLogin}
                  >
                    <img src="/icons/user.svg" alt="login" />
                  </div>
                )}
                <>
                  {!user.isLoggedIn ? (
                    <>
                      {user.isLoading ? (
                        <Skeleton baseColor="" borderRadius={"20px"} width={"100px"} height={"30px"} />
                      ) : (
                        <>
                          <div onClick={redirectToLogin} className="login">
                            <span>Log In</span>
                          </div>
                          <div className="signup" onClick={redirectToSignUp}>
                            <i className="icofont-users "></i> <span>Sign Up</span>{" "}
                          </div>
                        </>
                      )}
                    </>
                  ) : (
                    <div className="position-relative">
                      <div
                        className="d-flex gap-2 align-items-center justify-content-center text-center border-2 pointer"
                        style={{ cursor: "pointer" }} // Ensure the container has some height for vertical centering
                        onClick={toggleDropdown}
                      >
                        {user.picture ? (
                          //TODO: webapp logs
                          <img
                            src={user.picture}
                            height="44px"
                            width="44px"
                            style={{ borderRadius: "50%", objectFit: "cover", cursor: "pointer" }}
                            alt="User Profile"
                          />
                        ) : (
                          <UserInitials name={user.username} />
                        )}
                        <span className="text-muted nav-username" style={{ cursor: "pointer" }}>
                          {user.username}
                        </span>
                        {isDropdownOpen ? (
                          <i className="bi bi-caret-up-fill" style={{ cursor: "pointer" }}></i>
                        ) : (
                          <i className="bi bi-caret-down-fill" style={{ cursor: "pointer" }}></i>
                        )}
                      </div>
                      {isDropdownOpen && (
                        <div
                          className="dropdown-menu d-flex flex-column justify-content-center align-items-center shadow-lg gap-2 show position-absolute mt-2"
                          style={{
                            right: 0,
                            background: "white",
                            borderRadius: "8px",
                            padding: "8px",
                            boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)",
                          }}
                        >
                          {/* Profile Option */}
                          <div
                            className="w-100 d-flex align-items-center px-3 py-2"
                            style={{
                              cursor: "pointer",
                              borderRadius: "6px",
                              transition: "background 0.2s",
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f5")}
                            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                            onClick={redirectToProfile}
                          >
                            <i
                              className="bi bi-person"
                              style={{
                                fontWeight: "bold",
                                fontSize: "18px",
                                marginRight: "10px",
                                color: "#333",
                              }}
                            ></i>
                            <span style={{ fontSize: "16px", fontWeight: "500", color: "#333" }}>Profile</span>
                          </div>

                          {/* Logout Option */}
                          <div
                            className="w-100 d-flex align-items-center px-3 py-2"
                            style={{
                              cursor: "pointer",
                              borderRadius: "6px",
                              transition: "background 0.2s",
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f5")} // Hover effect
                            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                            onClick={onLogout}
                          >
                            <i
                              className="bi bi-box-arrow-right"
                              style={{
                                fontWeight: "bold",
                                fontSize: "18px",
                                marginRight: "10px",
                                color: "#333",
                              }}
                            ></i>
                            <span style={{ fontSize: "16px", fontWeight: "500", color: "#333" }}>Log out</span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
