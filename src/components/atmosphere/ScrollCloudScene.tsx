import { useEffect, useRef, useState } from "react";
import "./ScrollCloudScene.css";

const categories = [
  {
    id: "kitchen-set",
    title: "Set Dapur",
    image: "/kitchen-set/kitchen-set-meja-marmer-hitam-double-sink-04.webp",
    alt: "Set dapur dengan permukaan meja marmer",
  },
  {
    id: "kamar-set",
    title: "Set Kamar",
    image: "/kamarset/kamar-set-ranjang-platform-abu-gelap-05.webp",
    alt: "Tempat tidur custom dengan headboard",
  },
  {
    id: "ruang-keluarga",
    title: "Ruang Keluarga",
    image: "/livingroom/ruang-keluarga-panel-tv-kayu-terang-04.webp",
    alt: "Interior ruang keluarga dengan backdrop TV",
  },
  {
    id: "lemari",
    title: "Lemari Custom",
    image: "/lemari/lemari-putih-meja-kerja-etalase-kaca-01.webp",
    alt: "Lemari dan meja rias custom",
  },
  {
    id: "kabinet-bawah-tangga",
    title: "Kabinet Bawah Tangga",
    image: "/kabinet-bawahtangga-area/kabinet-bawah-tangga-laci-abu-01.webp",
    alt: "Kabinet penyimpanan di bawah tangga",
  },
  {
    id: "backdrop-tv",
    title: "Backdrop TV",
    image: "/backdrop-tv/backdrop-tv-panel-putih-bilah-kayu-01.webp",
    alt: "Backdrop TV dengan panel dan kabinet",
  },
  {
    id: "wastafel-wc",
    title: "Wastafel & WC",
    image: "/wastafel-wc/wastafel-kabinet-kayu-cermin-susun-01.webp",
    alt: "Wastafel dan kabinet kamar mandi",
  },
  {
    id: "momen-pengerjaan",
    title: "Proses Pengerjaan",
    image: "/saat-kerja/proses-kerja-pemasangan-panel-dinding-02.webp",
    alt: "Proses pengerjaan interior di lokasi",
  },
];

export default function ScrollCloudScene() {
  const sceneRef = useRef<HTMLElement>(null);
  const spreadTimerRef = useRef<number | null>(null);
  const [animationStage, setAnimationStage] = useState<
    "hidden" | "stacked" | "spread"
  >(
    () =>
      typeof IntersectionObserver === "undefined" ||
      (typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches)
        ? "spread"
        : "hidden",
  );

  useEffect(() => {
    const scene = sceneRef.current;
    if (
      !scene ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const clearSpreadTimer = () => {
      if (spreadTimerRef.current !== null) {
        window.clearTimeout(spreadTimerRef.current);
        spreadTimerRef.current = null;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        clearSpreadTimer();

        if (!entry.isIntersecting) {
          setAnimationStage("hidden");
          return;
        }

        setAnimationStage("stacked");
        spreadTimerRef.current = window.setTimeout(() => {
          setAnimationStage("spread");
          spreadTimerRef.current = null;
        }, 800);
      },
      { threshold: 0.12 },
    );

    observer.observe(scene);
    return () => {
      observer.disconnect();
      clearSpreadTimer();
    };
  }, []);

  return (
    <section
      ref={sceneRef}
      className={`scroll-cloud-scene${
        animationStage === "hidden" ? "" : ` is-${animationStage}`
      }`}
      aria-labelledby="scroll-cloud-title"
    >
      <header className="scroll-cloud-scene__heading">
        <p>JELAJAHI KARYA KAMI</p>
        <h2 id="scroll-cloud-title">Galeri mana yang ingin anda lihat?</h2>
        <span>Pilih foto untuk langsung menuju koleksi kategorinya.</span>
        <small className="scroll-cloud-scene__proof">
          Semua foto di galeri ini adalah{" "}
          <strong>dokumentasi asli</strong> hasil pengerjaan kami di lapangan.
        </small>
      </header>

      <nav
        className="scroll-cloud-scene__categories"
        aria-label="Pilih kategori interior"
      >
        {categories.map((category, index) => (
          <a
            className="scroll-cloud-scene__category"
            href={`#${category.id}`}
            key={category.id}
            onClick={(event) => {
              if (
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
              ) {
                return;
              }

              const target = document.getElementById(category.id);
              if (!(target instanceof HTMLElement)) return;

              event.preventDefault();

              const hash = `#${category.id}`;
              if (window.location.hash !== hash) {
                window.history.pushState(null, "", hash);
              }

              let targetTop = 0;
              let element: HTMLElement | null = target;
              while (element) {
                targetTop += element.offsetTop;
                element =
                  element.offsetParent instanceof HTMLElement
                    ? element.offsetParent
                    : null;
              }

              const reducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
              ).matches;
              const topOffset = Math.min(80, window.innerHeight * 0.15);

              window.scrollTo({
                top: Math.max(0, targetTop - topOffset),
                behavior: reducedMotion ? "auto" : "smooth",
              });
            }}
            aria-label={`Lihat kategori ${category.title}`}
            aria-hidden={
              animationStage === "hidden" ||
              (animationStage === "stacked" && index > 0)
            }
            tabIndex={
              animationStage === "spread" ||
              (animationStage === "stacked" && index === 0)
                ? 0
                : -1
            }
          >
            <figure className="scroll-cloud-scene__photo">
              <img
                src={category.image}
                alt={category.alt}
                loading="lazy"
                decoding="async"
              />
              <span className="scroll-cloud-scene__number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <figcaption>{category.title}</figcaption>
            </figure>
          </a>
        ))}
      </nav>
    </section>
  );
}
