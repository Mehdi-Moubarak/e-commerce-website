import React from "react";
import { NavLink } from "react-router-dom";
import { useLanguage } from "../../../context/languageContext";

function ShopByCategory() {
  const { t } = useLanguage();

  const categories = [
    { key: "categoryAbayas", image: "images/category-abayas.svg" },
    { key: "categoryWorkwear", image: "images/category-workwear.svg" },
    { key: "categoryHijabSets", image: "images/category-hijab-sets.svg" },
  ];

  return (
    <div className="category-section">
      <div className="container">
        <h2 className="section-title text-center mb-5">{t("categoryTitle")}</h2>
        <div className="row g-4">
          {categories.map((c) => (
            <div className="col-12 col-md-4" key={c.key}>
              <NavLink to="/shop" className="category-tile">
                <img
                  src={c.image}
                  alt={t(c.key)}
                  width={800}
                  height={1000}
                  loading="lazy"
                  className="img-fluid"
                />
                <span className="category-tile-name">{t(c.key)}</span>
              </NavLink>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ShopByCategory;
