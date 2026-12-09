import React from 'react'
import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";
import BedLinen from "../category/bed-linen.jsx";


const Bed = () => {
  return (
    <div>
        <Header />
        <BedLinen />
        <Footer />
    </div>
  )
}

export default Bed
