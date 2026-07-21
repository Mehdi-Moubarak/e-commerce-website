import React from "react";
import { NavLink } from "react-router-dom";
import { ROUTES } from "../utils/constants";

const Hero = ({ title, description, buttonText, buttonLink, image, imageAlt }) => {
  const isFullHero = Boolean(description || buttonText);

  return (
    <div>
      <div className="hero">
        <div className="container">
          <div className="row justify-content-between align-items-center">
            <div className={isFullHero ? "col-lg-5" : "col-12"}>
              <div className="intro-excerpt">
                <h1>{title}</h1>
                {description && <p className="mb-4">{description}</p>}
                {buttonText && (
                  <p>
                    <NavLink to={buttonLink || ROUTES.shop} className="btn btn-secondary me-2">
                      {buttonText}
                    </NavLink>
                  </p>
                )}
              </div>
            </div>
            {isFullHero && (
              <div className="col-lg-7">
                <div className="hero-img-wrap">
                  <img
                    src={image || "images/hero-nour.svg"}
                    className="img-fluid"
                    alt={imageAlt || "NOUR"}
                    width={960}
                    height={1200}
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
