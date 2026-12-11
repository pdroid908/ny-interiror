import { useEffect } from "react";
import { Mail, MapPin, MessageCircle, Music2, Share2 } from "lucide-react";
import logo from "../assets/logo.jpg";
import CloudTransition from "../components/atmosphere/CloudTransition";
import ScrollCloudScene from "../components/atmosphere/ScrollCloudScene";
import HeroSection from "../components/hero/HeroSection";
import FeaturedShowcase from "../components/featured/FeaturedShowcase";
import FaqSection from "../components/faq/FaqSection";
import Bg from "../Bg";
import BackdropTvGallery from "../features/galleries/backdrop-tv";
import KamarSetGallery from "../features/galleries/kamar-set";
import KitchenSetGallery from "../features/galleries/kitchen-set";
import StairCabinetGallery from "../features/galleries/kabinet-bawah-tangga";
import LemariGallery from "../features/galleries/lemari";
import WorkMomentsGallery from "../features/galleries/momen-pengerjaan";
import LivingRoomGallery from "../features/galleries/ruang-keluarga";
import BathroomGallery from "../features/galleries/wastafel-wc";
import { whatsappUrl } from "../config/contact";
import "./Home.css";

export default function Home() {
  useEffect(() => {
    const revealTargets =
      document.querySelectorAll<HTMLElement>("[data-reveal]");
    const showAll = () => {
      revealTargets.forEach((element) => element.classList.add("is-visible"));
    };

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      showAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    revealTargets.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="home-page" id="home">
      <Bg />
      <div className="home-page__content">
        <main>
          <HeroSection />
          <FeaturedShowcase />
          <ScrollCloudScene />

          <KitchenSetGallery />
          <CloudTransition nextTitle="Set Kamar" tone="mist" />
          <KamarSetGallery />
          <CloudTransition nextTitle="Ruang Keluarga" tone="warm" />
          <LivingRoomGallery />
          <CloudTransition nextTitle="Lemari Custom" tone="stone" />
          <LemariGallery />
          <CloudTransition nextTitle="Kabinet Bawah Tangga" tone="warm" />
          <StairCabinetGallery />
          <CloudTransition nextTitle="Backdrop TV" tone="mist" />
          <BackdropTvGallery />
          <CloudTransition nextTitle="Wastafel & WC" tone="stone" />
          <BathroomGallery />
          <CloudTransition nextTitle="Momen Pengerjaan" tone="warm" />
          <WorkMomentsGallery />
          <FaqSection />
        </main>

        <footer className="site-footer" data-reveal aria-labelledby="footer-title">
          <div className="site-footer__inner">
            <div className="site-footer__intro">
              <a className="brand brand--footer" href="#home">
                <img className="brand__logo" src={logo} alt="" />
                <span className="brand__name">
                  <strong>NY INTERIOR</strong>
                  <small>Ruang nyaman, dibuat untukmu.</small>
                </span>
              </a>
              <p>
                Interior dan furnitur custom yang dirancang untuk membuat
                setiap ruang terasa lebih nyaman.
              </p>
              <a
                className="footer-cta"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle aria-hidden="true" size={18} />
                <span>Mari diskusi tentang ruangmu</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="site-footer__contacts">
              <h2 id="footer-title">Terhubung dengan kami</h2>
              <p>Punya ide untuk ruang baru? Kami siap membantu.</p>
              <div className="footer-links">
                <a
                  className="footer-link"
                  href="mailto:p1998nr@gmail.com"
                  aria-label="Kirim email ke p1998nr@gmail.com"
                >
                  <Mail aria-hidden="true" />
                  <span>Email</span>
                  <small>p1998nr@gmail.com</small>
                </a>
                <a
                  className="footer-link"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Hubungi NY Interior melalui WhatsApp"
                >
                  <MessageCircle aria-hidden="true" />
                  <span>WhatsApp</span>
                  <small>Chat langsung</small>
                </a>
                <a
                  className="footer-link"
                  href="https://www.tiktok.com/@putranur99"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Kunjungi TikTok @putranur99"
                >
                  <Music2 aria-hidden="true" />
                  <span>TikTok</span>
                  <small>@putranur99</small>
                </a>
                <a
                  className="footer-link"
                  href="https://www.facebook.com/search/top/?q=NY%20Interior"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Cari NY Interior di Facebook"
                >
                  <Share2 aria-hidden="true" />
                  <span>Facebook</span>
                  <small>Cari NY Interior</small>
                </a>
                <a
                  className="footer-link"
                  href="https://www.google.com/maps/search/?api=1&query=Kantor+Gubernur+Jogja"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Lihat Kantor Gubernur Jogja di Google Maps"
                >
                  <MapPin aria-hidden="true" />
                  <span>Lokasi</span>
                  <small>Kantor Gubernur Jogja</small>
                </a>
              </div>
            </div>
          </div>
          <div className="site-footer__bottom">
            <span>© {new Date().getFullYear()} NY Interior</span>
            <a href="#home">Kembali ke atas ↑</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
