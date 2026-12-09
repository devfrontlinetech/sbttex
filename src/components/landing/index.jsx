import Header from "../../components/layouts/header/header.jsx";
import Hero from "../../components/landing/hero.jsx";
// import AboutOne from "../../components/landing/about-01.jsx";
import Product from "../../components/landing/product.jsx";
import WhyChoose from "./why-choose.jsx";
import Testimonial from "./testimonial.jsx";
import Brand from "../../components/landing/brands.jsx";
// import Getoff from "../../components/landing/get-off.jsx";
import Footer from "../../components/layouts/footer/footer.jsx";

const Index = () => {
  return (
    <div>
        <Header />
        <Hero />
        <Product />
        {/* <AboutOne /> */}
        <WhyChoose />
        <Testimonial />
        <Brand />
        {/* <Getoff /> */}
        <Footer />
    </div>
  )
}

export default Index
