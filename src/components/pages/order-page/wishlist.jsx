import React, { useState } from "react";
import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";
import "../../../assets/css/page/wishlist.css";

import sampleImg from "../../../assets/img/landing/sofa-4.webp";

/* currency */
const formatINR = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);

const Wishlist = () => {
  const [items, setItems] = useState([
    {
      id: 1,
      name: "Luxury Sofa Cover",
      price: 799,
      image: sampleImg,
      stock: true,
    },
    {
      id: 2,
      name: "Premium Beach Towel",
      price: 599,
      image: sampleImg,
      stock: false,
    },
  ]);

  const removeItem = (id) => {
    setItems((p) => p.filter((i) => i.id !== id));
  };

  const moveToCart = (item) => {
    console.log("Move to cart:", item);
    removeItem(item.id);
  };

  return (
    <>
      <Header />

      <div className="wishlist-page">
        <div className="wishlist-container">
          <h1 className="wishlist-title">My Wishlist ({items.length})</h1>

          {items.length === 0 ? (
            <div className="wishlist-empty">
              <h2>Your wishlist is empty</h2>
              <p>Save products you love for later</p>
              <button className="btn-primary">Continue Shopping</button>
            </div>
          ) : (
            <div className="wishlist-grid">
              {items.map((item) => (
                <div key={item.id} className="wish-card">
                  <div className="wish-img">
                    <img src={item.image} alt={item.name} />
                    {!item.stock && (
                      <span className="badge out">Out of stock</span>
                    )}
                  </div>

                  <div className="wish-body">
                    <h3>{item.name}</h3>
                    <p className="price">{formatINR(item.price)}</p>

                    <div className="wish-actions">
                      <button
                        className="move-btn"
                        disabled={!item.stock}
                        onClick={() => moveToCart(item)}
                      >
                        Move to Cart
                      </button>

                      <button
                        className="remove-btn"
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Wishlist;
