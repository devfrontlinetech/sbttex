import React, { useState } from "react";
import { FaWhatsapp, FaPhoneAlt, FaCog, FaTimes } from "react-icons/fa";

import "../../../assets/css/page/float.css";

const FloatingContact = () => {
  const [isOpen, setIsOpen] = useState(false);

  const phone = "+919944437147";
  const whatsapp = "919944457147";

  return (
    <div className={`floating-contact ${isOpen ? "active" : ""}`}>
      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${whatsapp}`}
        target="_blank"
        rel="noreferrer"
        className="float-btn whatsapp"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp />
      </a>

      {/* Call Button */}
      <a href={`tel:${phone}`} className="float-btn call" aria-label="Call us">
        <FaPhoneAlt />
      </a>

      {/* Settings Toggle Button */}
      <button
        type="button"
        className="float-btn settings"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close contact options" : "Open contact options"}
        aria-expanded={isOpen}
      >
        {isOpen ? <FaTimes /> : <FaCog />}
      </button>
    </div>
  );
};

export default FloatingContact;
