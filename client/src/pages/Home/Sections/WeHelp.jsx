import React from "react";
import { NavLink } from "react-router-dom";
import { useLanguage } from "../../../context/languageContext";

function WeHelp() {
  const { t } = useLanguage();

  return (
    <div className="we-help-section">
      <div className="container">
        <div className="row justify-content-between align-items-center">
          <div className="col-lg-7 mb-5 mb-lg-0">
            <img
              src="images/spotlight-abaya-edit.svg"
              alt={t("spotlightTitle")}
              width={960}
              height={1200}
              loading="lazy"
              className="img-fluid"
            />
          </div>
          <div className="col-lg-5 ps-lg-5">
            <h2 className="section-title mb-4">{t("spotlightTitle")}</h2>
            <p>{t("spotlightBody")}</p>
            <p>
              <NavLink to="/shop" className="btn">
                {t("spotlightCta")}
              </NavLink>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeHelp;
