import { useEffect, useRef, useState } from "react";
import logo from "../../assets/logo.jpg";
import "./HeroSection.css";
import { whatsappUrl } from "../../config/contact";

const heroImage =
  "/backdrop-tv/backdrop-tv-panel-putih-bilah-kayu-01.webp";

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
          <small>
            Custom interior & furniture <span />
            YOGYAKARTA
          </small>
        </span>
      </a>

      <div className="hero-section__content">
        <h1 id="hero-title">
          Jasa Desain
          <br />
          <em>Interior & Eksterior.</em>
        </h1>
        <p className="hero-section__description">
          Kami merancang dan mengerjakan interior sesuai kebutuhan ruang,
          dengan proses transparan dan hasil yang rapi.
        </p>
        <div className="hero-section__actions">
          <a
            className="hero-button hero-button--light"
            href={whatsappUrl}
            aria-label="Mulai konsultasi gratis melalui WhatsApp"
          >
            Mulai konsultasi via WhatsApp <span aria-hidden="true">↗</span>
            <span className="hero-button__badge" aria-hidden="true">
              FREE
            </span>
          </a>
          <a className="hero-section__secondary" href="/about">
            Tentang kami <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div
        className="hero-section__experience"
        aria-label="Pengalaman pengerjaan NY Interior"
      >
        <p>Pernah dipercaya untuk</p>
        <div className="hero-section__experience-viewport">
          <div className="hero-section__experience-grid">
            <span>
              <strong>Hunian</strong>
              <small>Custom interior</small>
            </span>
            <span>
              <strong>Hotel</strong>
              <small>Interior &amp; kamar</small>
            </span>
            <span>
              <strong>Kantor Gubernur</strong>
              <small>Daerah Istimewa Yogyakarta</small>
            </span>
            <span>
              <strong>JEC Jogja</strong>
              <small>Expo &amp; ruang komersial</small>
            </span>
            <span aria-hidden="true">
              <strong>Hunian</strong>
              <small>Custom interior</small>
            </span>
            <span aria-hidden="true">
              <strong>Hotel</strong>
              <small>Interior &amp; kamar</small>
            </span>
            <span aria-hidden="true">
              <strong>Kantor Gubernur</strong>
              <small>Daerah Istimewa Yogyakarta</small>
            </span>
            <span aria-hidden="true">
              <strong>JEC Jogja</strong>
              <small>Expo &amp; ruang komersial</small>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
