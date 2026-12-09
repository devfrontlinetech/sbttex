import React, { useState } from "react";
import Header from "../layouts/header/header.jsx";
import Footer from "../layouts/footer/footer.jsx";
import "../../assets/css/page/track-order.css";

const TrackOrder = () => {
  const [activeTab, setActiveTab] = useState("domestic");
  const [trackingId, setTrackingId] = useState("");
  const [result, setResult] = useState(null);

  // Dummy shipment locations for illustration
  const locations = {
    domestic: [
      "Warehouse - Mumbai",
      "Dispatch Center - Pune",
      "In Transit - Nashik",
      "Out for Delivery - Surat",
    ],
    international: [
      "Warehouse - Mumbai",
      "Port of Loading - Mumbai",
      "In Transit - Dubai",
      "Customs - Dubai",
      "In Transit - Destination Port",
    ],
  };

  const handleTrack = (e) => {
    e.preventDefault();

    if (!trackingId) {
      alert("Please enter a Tracking ID");
      return;
    }

    // Randomly pick a location for demonstration
    const tempLocationList = locations[activeTab];
    const randomIndex = Math.floor(Math.random() * tempLocationList.length);
    const currentLocation = tempLocationList[randomIndex];

    const orderStatus =
      activeTab === "domestic"
        ? `Domestic order ${trackingId} is in transit.`
        : `International order ${trackingId} is being processed for shipment.`;

    setResult({ status: orderStatus, location: currentLocation });
  };

  return (
    <>
      <Header />
      <div className="space-top">
        <div className="track-order-page">
          <h1>Track Your Textile Order</h1>
          <p>Enter your Tracking ID to see the latest status of your order.</p>

          {/* Tabs */}
          <div className="tracker-tabs">
            <button
              className={activeTab === "domestic" ? "active" : ""}
              onClick={() => {
                setActiveTab("domestic");
                setResult(null);
                setTrackingId("");
              }}
            >
              Domestic
            </button>
            <button
              className={activeTab === "international" ? "active" : ""}
              onClick={() => {
                setActiveTab("international");
                setResult(null);
                setTrackingId("");
              }}
            >
              International
            </button>
          </div>

          {/* Tracker Form */}
          <form className="tracker-form" onSubmit={handleTrack}>
            <input
              type="text"
              placeholder="Enter Tracking ID"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
            />
            <button type="submit">Track Order</button>
          </form>

          {/* Result */}
          {result && (
            <div className="tracker-result">
              <p>
                <strong>Status:</strong> {result.status}
              </p>
              <p>
                <strong>Current Location:</strong> {result.location}
              </p>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default TrackOrder;
