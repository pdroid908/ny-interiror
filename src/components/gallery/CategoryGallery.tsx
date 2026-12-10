import { useEffect, useRef, useState } from "react";
import "./CategoryGallery.css";

type CategoryGalleryProps = {
  id: string;
  number: string;
  title: string;
  description: string;
  photos: readonly string[];
  className: string;
};

function GalleryImage({ src, alt }: { src: string; alt: string }) {
  const imageRef = useRef<HTMLImageElement>(null);
  const [nearViewport, setNearViewport] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const image = imageRef.current;
    if (!image || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "180px 240px" },
    );

    observer.observe(image);
    return () => observer.disconnect();
  }, []);

  return (
    <img
      ref={imageRef}
      className={`gallery-card__image${loaded ? " is-loaded" : ""}`}
      src={src}
      alt={alt}
      loading={nearViewport ? "eager" : "lazy"}
      decoding="async"
      onLoad={() => setLoaded(true)}
    />
  );
}

export default function CategoryGallery({
  id,
  number,
  title,
  description,
  photos,
  className,
}: CategoryGalleryProps) {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollRail = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;

    rail.scrollBy({
      left: rail.clientWidth * 0.82 * direction,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <section
      className={`category-gallery ${className}`}
      id={id}
      data-reveal
      aria-labelledby={`${id}-title`}
    >
      <div className="category-gallery__inner">
        <header className="category-gallery__heading">
          <div className="category-gallery__title-group">
            <p className="category-gallery__eyebrow">
              <span>{number}</span> / PORTOFOLIO
            </p>
            <h2 id={`${id}-title`}>{title}</h2>
            <p className="category-gallery__description">{description}</p>
          </div>
          <div className="category-gallery__controls">
            <span>{photos.length} foto</span>
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              aria-label={`Geser foto ${title} ke kiri`}
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              aria-label={`Geser foto ${title} ke kanan`}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </header>

        <div
          className="category-gallery__rail"
          ref={railRef}
          tabIndex={0}
          role="list"
          aria-label={`Galeri ${title}. Geser untuk melihat semua foto.`}
        >
          {photos.map((photo, index) => (
            <figure
              className="gallery-card"
              key={photo}
              role="listitem"
              style={{ transitionDelay: `${(index % 8) * 45}ms` }}
            >
              <div className="gallery-card__image-wrap">
                <GalleryImage
                  src={photo}
                  alt={`${title}, foto ${index + 1} dari ${photos.length}`}
                />
                <figcaption>
                  <span>{title}</span>
                  <span>
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(photos.length).padStart(2, "0")}
                  </span>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
