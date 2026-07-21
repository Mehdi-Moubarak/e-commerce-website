import React from "react";
import { useLanguage } from "../context/languageContext";

const testimonial = {
  name: { en: "Salma B.", ar: "سلمى ب." },
  role: { en: "Casablanca", ar: "الدار البيضاء" },
  text: {
    en: "The first abaya that doesn't feel like a compromise — structured enough for the office, breathable enough for a Casablanca summer.",
    ar: "أول عباية لا تشعرني بأنني قدّمت تنازلاً — مهيكلة بما يكفي للمكتب، وخفيفة بما يكفي لصيف الدار البيضاء.",
  },
};

function Testimonials() {
  const { t, lang } = useLanguage();
  return (
    <div className="testimonial-section">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center mb-5">
            <h2 className="section-title">{t("testimonialTitle")}</h2>
          </div>
        </div>
        <div className="row justify-content-center text-center">
          <div className="col-md-6">
            <blockquote className="blockquote mb-3">
              <p className="fst-italic">&ldquo;{testimonial.text[lang] || testimonial.text.en}&rdquo;</p>
            </blockquote>
            <p className="mb-0"><strong>{testimonial.name[lang] || testimonial.name.en}</strong></p>
            <p className="text-muted small">{testimonial.role[lang] || testimonial.role.en}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Testimonials;
