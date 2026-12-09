import React, { useMemo, useState } from "react";
import Header from "../../layouts/header/header.jsx";
import Footer from "../../layouts/footer/footer.jsx";
import "../../../assets/css/page/cart.css"
import sofaImage from "../../../assets/img/landing/sofa-4.webp";

/* =========================
   Currency Formatter
========================= */

const formatINR = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);

/* =========================
   Component
========================= */

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Sofa Cloth",
      price: 499,
      qty: 1,
      image: sofaImage,
      stock: 10,
    },
    {
      id: 2,
      name: "Beach Towel",
      price: 599,
      qty: 2,
      image: sofaImage,
      stock: 5,
    },
  ]);

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  /* =========================
     CART ACTIONS
  ========================= */

  const increaseQty = (id) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id && item.qty < item.stock
          ? { ...item, qty: item.qty + 1 }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id && item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item
      )
    );
  };

  const updateQty = (id, value) => {
    const v = Math.max(1, Number(value) || 1);
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, qty: Math.min(v, item.stock) } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  /* =========================
     TOTALS
  ========================= */

  const subtotal = useMemo(
    () => cartItems.reduce((s, i) => s + i.price * i.qty, 0),
    [cartItems]
  );

  const tax = Math.round(subtotal * 0.05);
  const shipping = subtotal > 999 ? 0 : subtotal > 0 ? 99 : 0;
  const total = subtotal + tax + shipping - discount;

  /* =========================
     COUPON DEMO
  ========================= */

  const applyCoupon = () => {
    if (coupon.toLowerCase() === "save10") {
      setDiscount(Math.round(subtotal * 0.1));
    } else {
      setDiscount(0);
      alert("Invalid coupon");
    }
  };

  /* ========================= */

  return (
    <>
      <Header />

      <div className="cart-page">
        <div className="cart-container">
          <h1 className="cart-title">
            Shopping Cart ({cartItems.length})
          </h1>

          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <h2>Your cart is empty</h2>
              <p>Add items to start your order</p>
              <button className="btn-primary">
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="cart-grid">
              {/* ================= ITEMS ================= */}

              <div className="cart-items">
                {cartItems.map((item) => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} />

                    <div className="cart-item-info">
                      <h3>{item.name}</h3>
                      <p className="price">
                        {formatINR(item.price)}
                      </p>

                      <div className="qty-controls">
                        <button
                          onClick={() => decreaseQty(item.id)}
                          disabled={item.qty === 1}
                        >
                          −
                        </button>

                        <input
                          type="number"
                          value={item.qty}
                          min="1"
                          max={item.stock}
                          onChange={(e) =>
                            updateQty(item.id, e.target.value)
                          }
                        />

                        <button
                          onClick={() => increaseQty(item.id)}
                          disabled={item.qty === item.stock}
                        >
                          +
                        </button>
                      </div>

                      <small>{item.stock} in stock</small>
                    </div>

                    <div className="cart-item-total">
                      {formatINR(item.price * item.qty)}
                    </div>

                    <button
                      className="remove-btn"
                      onClick={() => removeItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              {/* ================= SUMMARY ================= */}

              <div className="cart-summary sticky">
                <h2>Order Summary</h2>

                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>{formatINR(subtotal)}</span>
                </div>

                <div className="summary-row">
                  <span>Tax</span>
                  <span>{formatINR(tax)}</span>
                </div>

                <div className="summary-row">
                  <span>Shipping</span>
                  <span>
                    {shipping === 0 ? "Free" : formatINR(shipping)}
                  </span>
                </div>

                {discount > 0 && (
                  <div className="summary-row discount">
                    <span>Discount</span>
                    <span>-{formatINR(discount)}</span>
                  </div>
                )}

                <div className="summary-total">
                  <span>Total</span>
                  <span>{formatINR(total)}</span>
                </div>

                <div className="coupon-box">
                  <input
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="Coupon code"
                  />
                  <button onClick={applyCoupon}>
                    Apply
                  </button>
                </div>

                <button className="checkout-btn">
                  Proceed to Checkout
                </button>

                <p className="secure-note">
                  🔒 Secure checkout guaranteed
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Cart;
