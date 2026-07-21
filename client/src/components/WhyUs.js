import React from "react";
import { useLanguage } from "../context/languageContext";

function WhyUs() {
  const { t } = useLanguage();

  return (
    <div>
      <div className="why-choose-section">
        <div className="container">
          <div className="row justify-content-between">
            <div className="col-lg-6">
              <h2 className="section-title">{t("whyUsTitle")}</h2>
              <p>{t("whyUsBody")}</p>

              <div className="row my-5">
                <div className="col-6 col-md-6">
                  <div className="feature">
                    <div className="icon">
                      <img src="images/truck.svg" alt="" width={40} height={40} loading="lazy" className="img-fluid" />
                    </div>
                    <h3>{t("whyUsShipping")}</h3>
                    <p>{t("whyUsShippingBody")}</p>
                  </div>
                </div>

                <div className="col-6 col-md-6">
                  <div className="feature">
                    <div className="icon">
                      <img src="images/bag.svg" alt="" width={40} height={40} loading="lazy" className="img-fluid" />
                    </div>
                    <h3>{t("whyUsFit")}</h3>
                    <p>{t("whyUsFitBody")}</p>
                  </div>
                </div>

                <div className="col-6 col-md-6">
                  <div className="feature">
                    <div className="icon">
                      <img src="images/support.svg" alt="" width={40} height={40} loading="lazy" className="img-fluid" />
                    </div>
                    <h3>{t("whyUsOpacity")}</h3>
                    <p>{t("whyUsOpacityBody")}</p>
                  </div>
                </div>

                <div className="col-6 col-md-6">
                  <div className="feature">
                    <div className="icon">
                      <img src="images/return.svg" alt="" width={40} height={40} loading="lazy" className="img-fluid" />
                    </div>
                    <h3>{t("whyUsReturns")}</h3>
                    <p>{t("whyUsReturnsBody")}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="img-wrap">
                <img
                  src="images/fabric-detail.svg"
                  alt=""
                  width={800}
                  height={1000}
                  loading="lazy"
                  className="img-fluid"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WhyUs;
