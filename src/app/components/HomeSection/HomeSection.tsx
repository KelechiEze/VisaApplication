"use client";

import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import "./HomeSection.css";

const HomeSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Use public folder paths directly
  const slides = [
    "/hero-airport.jpg",
    "/hero-passport.jpg",
    "/hero-embassy.jpg",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="home-section">
      {/* Carousel Background */}
      <div className="carousel-container">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`carousel-slide ${
              index === currentSlide ? "active" : ""
            }`}
          >
            <Image
              src={slide}
              alt={`Slide ${index + 1}`}
              fill
              priority={index === 0}
              className="carousel-image"
              style={{ objectFit: "cover" }}
            />
            <div className="carousel-overlay" />
          </div>
        ))}
      </div>

      {/* Hero Content */}
      <div className="hero-content">
        <h1 className="hero-title">Apply for Your Visa With Confidence</h1>
        <p className="hero-subtitle">
          Secure, fast, and reliable visa application processing for travelers
          worldwide
        </p>
        <Link href="/apply" className="hero-button">
          <span>Get Started</span>
          <ArrowRight className="button-icon" size={20} />
        </Link>
      </div>

      {/* Carousel Indicators */}
      <div className="carousel-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentSlide ? "active" : ""}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default HomeSection;
