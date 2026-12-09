import React from "react";
import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";
import LivingLinen from "../category/living-linen.jsx";

const LivingHall = () => {
  return (
    <div>
      <Header />
      <LivingLinen />
      <Footer />
    </div>
  );
};

export default LivingHall;
