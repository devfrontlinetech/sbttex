import React from 'react'
import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";
import KitchenLinen from "../category/kitchen-linen.jsx";


const Kitchen = () => {
  return (
    <div>
        <Header />
        <KitchenLinen />
        <Footer />
      
    </div>
  )
}

export default Kitchen;
