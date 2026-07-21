import React from "react";
import { NavLink } from "react-router-dom";
import { useLanguage } from "../../../context/languageContext";

function SizingStrip() {
  const { t } = useLanguage();
  return (
    <div className="sizing-strip">
      <div className="container text-center">
        <p className="mb-0">
          {t("sizingStrip")}{" "}
          <NavLink to="/shop">{t("sizingStripLink")}</NavLink>
        </p>
      </div>
    </div>
  );
}

export default SizingStrip;
