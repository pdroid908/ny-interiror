import { useEffect } from "react";
import logo from "../assets/logo.jpg";
import CloudJourneyScene from "../components/atmosphere/CloudJourneyScene";
import { whatsappUrl } from "../config/contact";
import "./About.css";

const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=Kantor+Gubernur+DIY+Yogyakarta";

export default function About() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Tentang Kami | NY Interior - Interior Jogja";

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="home-page about-page" id="home">
      <CloudJourneyScene />
      <div className="home-page__content about-page__content">
        <header className="about-page__topbar">
          <a className="about-page__brand" href="/" aria-label="NY Interior">
            <img src={logo} alt="" />
            <span>
              <strong>NY INTERIOR</strong>
              <small>Custom interior & furniture</small>
            </span>
          </a>
          <a className="about-page__home-link" href="/">
            <span aria-hidden="true">←</span> Beranda
          </a>
        </header>

        <main className="about-page__main">
          <section className="about-page__intro" aria-labelledby="about-title">
            <div className="about-page__intro-copy">
              <p className="about-page__eyebrow">
                TENTANG NY INTERIOR <span /> YOGYAKARTA
              </p>
              <h1 id="about-title">
                Ruang yang baik
                <br />
                <em>berawal dari cerita.</em>
              </h1>
              <p className="about-page__lead">
                NY Interior adalah studio interior dan furnitur custom dari
                Yogyakarta. Kami merancang ruang yang nyaman, fungsional, dan
                dekat dengan kebutuhan orang yang menggunakannya.
              </p>
              <p className="about-page__description">
                Dari hunian hingga ruang komersial, setiap proyek dimulai dengan
                mendengarkan kebutuhan, mengolah ide, lalu mewujudkannya dengan
                perhatian pada detail.
              </p>
              <div className="about-page__actions">
                <a
                  className="about-button about-button--primary"
                  href="/"
                >
                  Jelajahi karya kami <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="about-button about-button--secondary"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Diskusikan proyek <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <aside className="about-page__signature" aria-label="Asal NY Interior">
              <span className="about-page__signature-mark">NY</span>
              <p>Berangkat dari Yogyakarta</p>
              <small>Menciptakan ruang yang terasa personal.</small>
            </aside>
          </section>

          <div className="about-page__details">
            <section
              className="about-page__card about-page__experience"
              aria-labelledby="about-experience-title"
            >
              <p className="about-page__eyebrow">PENGALAMAN</p>
              <h2 id="about-experience-title">
                Beragam ruang,
                <br />
                satu perhatian pada detail.
              </h2>
              <p>
                Pengalaman kami mencakup proyek hunian, hotel, kantor, serta
                pekerjaan di area JEC Yogyakarta.
              </p>
              <ul className="about-page__specialties">
                <li>Hunian & furnitur custom</li>
                <li>Hotel & ruang komersial</li>
                <li>Kantor & area JEC</li>
              </ul>
            </section>

            <section
              className="about-page__card about-page__location"
              aria-labelledby="about-location-title"
            >
              <p className="about-page__eyebrow">LOKASI</p>
              <h2 id="about-location-title">Bertumbuh dari Jogja.</h2>
              <p>
                Produksi kami berada di Jogja. Jika ingin melihat proses
                pengerjaan atau berdiskusi langsung, silakan mampir ke lokasi
                kami.
              </p>
              <a
                className="about-page__map-link"
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
              >
                Kantor Gubernur DIY, Yogyakarta
                <span aria-hidden="true">↗</span>
              </a>
            </section>
          </div>
        </main>

        <footer className="about-page__footer">
          <span>© {new Date().getFullYear()} NY Interior</span>
          <a href="/">Kembali ke beranda</a>
        </footer>
      </div>
    </div>
  );
}
