import "../../App.css";
import WhyUs from "../../components/WhyUs";
import Testimonials from "../../components/Testimonials";
import ExporeProducts from "./Sections/ExporeProducts";
import Hero from "../../components/Hero";
import WeHelp from "./Sections/WeHelp";
import PopularProducts from "./Sections/PopularProducts";
import StatementBar from "./Sections/StatementBar";
import ShopByCategory from "./Sections/ShopByCategory";
import SizingStrip from "./Sections/SizingStrip";
import useSEO from "../../hooks/useSEO";
import { useLanguage } from "../../context/languageContext";

const Divider = () => (
  <div className="section-divider" aria-hidden="true">
    <span>&#9770;</span>
  </div>
);

const Home = () => {
  const { t } = useLanguage();
  useSEO({
    title: "Home",
    description: "NOUR — modest abayas, workwear, and coordinated hijab sets in premium, opacity-tested fabrics. Delivered across Morocco.",
    keywords: "abayas, modest fashion, hijab sets, modest workwear, Morocco, modest clothing",
  });
  return (
    <>
      <Hero
        title={t("heroHeadline")}
        description={t("heroSubhead")}
        buttonText={t("heroCta")}
        buttonLink="/shop"
        image="images/hero-nour.svg"
        imageAlt={t("heroHeadline")}
      />
      <StatementBar />
      <ShopByCategory />
      <Divider />
      <WeHelp />
      <Divider />
      <WhyUs />
      <Divider />
      <ExporeProducts />
      <PopularProducts />
      <Divider />
      <Testimonials />
      <SizingStrip />
    </>
  );
};

export default Home;
