import { Link } from "react-router-dom";
import logo from "../../../public/images/logo/acme-invest-logo.svg";

const Navbar = () => {
  return (
    <header
      className={"header-section"}
      style={{
        background: "rgba(255, 255, 255, 0.50)",
      }}
    >
      <div className="header-bottom">
        <div className="container">
          <div className="header-wrapper">
            <div className="logo">
              <Link to="/">
                <img src={logo} alt="logo" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
