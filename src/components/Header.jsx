import React from "react";

export default function Header(){
  return (
    <header className="header">
      <div className="container nav">
        <div className="brand">
          <h1>IndusCare Hospital</h1>
          <div className="tag">Dil se care</div>
        </div>
        <nav>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#appointment" className="btn">Book</a>
        </nav>
      </div>
    </header>
  );
}
