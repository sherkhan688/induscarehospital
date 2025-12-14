import React from "react";

export default function Footer(){
  return (
    <footer className="footer">
      <div className="container">
        <div>© {new Date().getFullYear()} IndusCare Hospital — Dil se care</div>
        <div>Contact: 99977 10008</div>
      </div>
    </footer>
  );
}
