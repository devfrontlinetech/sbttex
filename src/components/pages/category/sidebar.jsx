import React from "react";
import "../../../assets/css/sidebar.css";

const Sidebar = ({ title, items }) => {
  return (
    <aside className="sidebar-section">
      <h3>{title}</h3>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
