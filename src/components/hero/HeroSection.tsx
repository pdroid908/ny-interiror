import { useEffect, useRef, useState } from "react";
import logo from "../../assets/logo.jpg";
import "./HeroSection.css";
import { whatsappUrl } from "../../config/contact";

const heroImage =
  "/backdrop-tv/260396aa-e98b-407a-93df-c74570bfadc0.jpg";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(hero);
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={heroRef}
      className={`hero-section${isVisible ? " is-visible" : ""}`}
      aria-labelledby="hero-title"
    >
      <img
        className="hero-section__image"
        src={heroImage}
        alt="Desain interior ruang keluarga dengan backdrop TV dan aksen kayu"
        fetchPriority="high"
      />
      <div className="hero-section__overlay" />

      <a
        className="hero-section__brand"
        href="#home"
        aria-label="NY Interior, kembali ke beranda"
      >
        <img className="hero-section__brand-logo" src={logo} alt="" />
        <span className="hero-section__brand-name">
          <strong>NY INTERIOR</strong>
          <small>Custom interior & furniture</small>
        </span>
      </a>

      <div className="hero-section__content">
        <p className="hero-section__eyebrow">
          INTERIOR & FURNITUR CUSTOM <span />
          DIRANCANG UNTUK KESEHARIAN
        </p>
        <h1 id="hero-title">
          Ruang yang terasa
          <br />
          <em>seperti milikmu.</em>
        </h1>
        <p className="hero-section__description">
          Kami membantu mewujudkan interior yang hangat, fungsional, dan
          dirancang mengikuti cara kamu hidup.
        </p>
        <div className="hero-section__actions">
          <a
            className="hero-button hero-button--light"
            href={whatsappUrl}
            aria-label="Mulai diskusi melalui WhatsApp"
          >
            Mulai konsultasi gratis via WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div className="hero-section__foot">
        <span>NY INTERIOR · CUSTOM FURNITURE</span>
        <span>RUANG YANG DIRANCANG PERSONAL</span>
      </div>
    </section>
  );
}
