import React, { useEffect, useState } from "react";

import slide1 from "../assets/a.jpeg";
import slide2 from "../assets/b.jpeg";
import slide3 from "../assets/c.jpeg";
import slide4 from "../assets/e.jpg";

import g1 from "../assets/a.jpeg";
import g2 from "../assets/b.jpeg";
import g3 from "../assets/c.jpeg";

import v1 from "../assets/video1.mp4";
import v2 from "../assets/video2.mp4";

import "../styles.css";

export default function Home() {
  const slides = [slide1, slide2, slide3, slide4];
  const images = [g1, g2, g3];
  const videos = [v1, v2];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="super-home">

      {/* ===== HERO SLIDER ===== */}
      <section className="slider-section">
        {slides.map((img, index) => (
          <div
            key={index}
            className={`slide ${index === currentSlide ? "active" : ""}`}
            style={{ backgroundImage: `url('${img}')` }}
          />
        ))}

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <h1>IndusCare Hospital</h1>
          <p>World-Class Healthcare | 24/7 Emergency | Expert Doctors</p>
          <a href="#appointment" className="primary-btn">
            Book Appointment
          </a>
        </div>
      </section>

      {/* ===== IMAGE GALLERY ===== */}
      <section className="section">
        <h2 className="section-title">Image Gallery</h2>

        <div className="gallery-grid">
          {images.map((img, i) => (
            <div
              className="gallery-card"
              key={i}
              onClick={() => setSelectedImage(img)}
            >
              <img src={img} alt="gallery" />
            </div>
          ))}
        </div>
      </section>

      {/* ===== VIDEO GALLERY ===== */}
      <section className="section">
        <h2 className="section-title">Video Gallery</h2>

        <div className="gallery-grid">
          {videos.map((vid, i) => (
            <div className="gallery-card" key={i}>
              <video controls>
                <source src={vid} type="video/mp4" />
              </video>
            </div>
          ))}
        </div>
      </section>

      {/* ===== IMAGE MODAL ===== */}
      {selectedImage && (
        <div className="image-modal" onClick={() => setSelectedImage(null)}>
          <span className="close-btn">&times;</span>
          <img src={selectedImage} alt="full view" />
        </div>
      )}
    </main>
  );
}
