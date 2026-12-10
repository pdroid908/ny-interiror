import { useEffect, useRef, useState } from "react";
import logo from "../../assets/logo.jpg";
import "./HeroSection.css";
import { whatsappUrl } from "../../config/contact";

const heroImage =
  "/backdrop-tv/260396aa-e98b-407a-93df-c74570bfadc0.webp";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === "undefined",
  );
  const [hasScrolled, setHasScrolled] = useState(false);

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

  useEffect(() => {
    let hasHiddenHint = false;
    const hideHintAfterScroll = () => {
      if (window.scrollY <= 24 || hasHiddenHint) return;
      hasHiddenHint = true;
      setHasScrolled(true);
    };

    window.addEventListener("scroll", hideHintAfterScroll, { passive: true });
    hideHintAfterScroll();

    return () => {
      window.removeEventListener("scroll", hideHintAfterScroll);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className={`hero-section${isVisible ? " is-visible" : ""}${
        hasScrolled ? " has-scrolled" : ""
      }`}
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
            Mulai konsultasi via WhatsApp <span aria-hidden="true">↗</span>
          </a>
          <a className="hero-section__secondary" href="/about">
            Tentang kami <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div className="hero-section__foot">
        <p className="hero-section__scroll-hint">
          <span>Scroll untuk melihat karya nyata kami</span>
          <span className="hero-section__scroll-cue" aria-hidden="true">
            <span />
            <span />
          </span>
        </p>
      </div>
    </section>
  );
}
