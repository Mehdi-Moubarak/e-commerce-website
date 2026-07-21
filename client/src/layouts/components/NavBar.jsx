import React, { useContext } from "react";
import "../../App.css";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../../context/authContext";
import { CartContext } from "../../context/cartContext";
import { useLanguage } from "../../context/languageContext";

function NavBar() {
  const { user, logout } = useContext(AuthContext);
  const { cartCount, clearCart } = useContext(CartContext);
  const { t, toggleLang } = useLanguage();

  const handleLogout = () => {
    clearCart();
    logout();
  };

  const navigation = [
    { name: t("navHome"), href: "/" },
    { name: t("navShop"), href: "/shop" },
    { name: t("navContact"), href: "/contact" },
  ];

  return (
    <header>
      <div>
        <nav
          className="custom-navbar navbar navbar navbar-expand-md navbar-dark bg-dark"
          aria-label="NOUR navigation bar"
        >
          <div className="container-fluid">
            <NavLink className="navbar-brand" to="/">
              <span>NOUR</span>
            </NavLink>

            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarsNour"
              aria-controls="navbarsNour"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarsNour">
              <ul className="custom-navbar-nav navbar-nav ms-auto mb-2 mb-md-0">
                {navigation.map((item) => (
                  <li key={item.name}>
                    <NavLink
                      to={item.href}
                      end={item.href === "/"}
                      className={({ isActive }) =>
                        `nav-link text-decoration-none${isActive ? " active" : ""}`
                      }
                    >
                      {item.name}
                    </NavLink>
                  </li>
                ))}
                {user && user.role === "admin" && (
                  <li>
                    <NavLink
                      to="/dashboard"
                      className={({ isActive }) =>
                        `nav-link text-decoration-none${isActive ? " active" : ""}`
                      }
                    >
                      {t("navAdmin")}
                    </NavLink>
                  </li>
                )}
              </ul>

              <ul className="custom-navbar-cta navbar-nav mb-2 mb-md-0 ms-5">
                <li>
                  <button
                    type="button"
                    className="nav-link btn btn-link lang-toggle"
                    onClick={toggleLang}
                    style={{ color: "inherit", background: "none", border: "1px solid rgba(255,255,255,0.4)", borderRadius: "4px", padding: "4px 10px", fontSize: "0.8rem" }}
                    title="Switch language"
                  >
                    {t("langToggle")}
                  </button>
                </li>
                <li>
                  <NavLink className="nav-link position-relative" to="/cart">
                    <i className="fa-solid fa-cart-shopping"></i>
                    {cartCount > 0 && (
                      <span
                        className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                        style={{ fontSize: "0.6rem" }}
                      >
                        {cartCount}
                      </span>
                    )}
                  </NavLink>
                </li>
                <li className="d-flex align-items-center">
                  {user ? (
                    <>
                      <NavLink
                        to="/my-orders"
                        className="nav-link text-white-50 small me-1 d-none d-md-inline"
                        title={t("navOrders")}
                      >
                        {t("navOrders")}
                      </NavLink>
                      <NavLink
                        to="/my-profile"
                        className="nav-link text-white-50 small me-1 d-none d-md-inline"
                        title={t("navProfile")}
                      >
                        {user.first_name || user.email}
                      </NavLink>
                      <button
                        className="nav-link btn btn-link"
                        style={{ color: "inherit", background: "none", border: "none", padding: "0.5rem" }}
                        onClick={handleLogout}
                        title={t("navLogout")}
                      >
                        <i className="fa fa-sign-out"></i>
                      </button>
                    </>
                  ) : (
                    <NavLink className="nav-link" to="/login" title={t("navLogin")}>
                      <i className="fa-solid fa-user"></i>
                    </NavLink>
                  )}
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default NavBar;
