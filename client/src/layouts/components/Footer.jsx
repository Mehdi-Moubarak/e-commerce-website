import React from "react";
import { NavLink } from "react-router-dom";
import { useLanguage } from "../../context/languageContext";

function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="footer-section">
      <div className="container relative">
        <div className="row g-5 mb-5">
          <div className="col-lg-4">
            <div className="mb-4 footer-logo-wrap">
              <NavLink to="/" className="footer-logo">
                <span>NOUR</span>
              </NavLink>
            </div>
            <q className="mb-4">{t("footerQuote")}</q>

            <ul className="list-unstyled custom-social">
              <li>
                <NavLink to="#">
                  <span className="fa fa-brands fa-facebook-f"></span>
                </NavLink>
              </li>
              <li>
                <NavLink to="#">
                  <span className="fa fa-brands fa-twitter"></span>
                </NavLink>
              </li>
              <li>
                <NavLink to="#">
                  <span className="fa fa-brands fa-instagram"></span>
                </NavLink>
              </li>
              <li>
                <NavLink to="#">
                  <span className="fa fa-brands fa-linkedin"></span>
                </NavLink>
              </li>
            </ul>
          </div>

          <div className="col-lg-8">
            <div className="row links-wrap">
              <div className="col-6 col-sm-6 col-md-3">
                <ul className="list-unstyled">
                  <li>
                    <NavLink to="/about">{t("footerAbout")}</NavLink>
                  </li>
                  <li>
                    <NavLink to="/services">{t("footerServices")}</NavLink>
                  </li>
                  <li>
                    <NavLink to="/shop">{t("footerShop")}</NavLink>
                  </li>
                  <li>
                    <NavLink to="/contact">{t("footerContact")}</NavLink>
                  </li>
                </ul>
              </div>

              <div className="col-6 col-sm-6 col-md-3">
                <ul className="list-unstyled">
                  <li>
                    <NavLink to="#">{t("footerTeam")}</NavLink>
                  </li>
                  <li>
                    <NavLink to="#">{t("footerPrivacy")}</NavLink>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="border-top copyright">
          <div className="row pt-4">
            <div className="col-lg-6"></div>
            <div className="col-lg-6 text-center text-lg-end">
              <ul className="list-unstyled d-inline-flex ms-auto">
                <li className="me-4">
                  <NavLink to="#">{t("footerTerms")}</NavLink>
                </li>
                <li>
                  <NavLink to="#">{t("footerPrivacy")}</NavLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
