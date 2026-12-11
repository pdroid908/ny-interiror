import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "../../config/contact";
import "./FaqSection.css";

const questions = [
  {
    question: "Bagaimana cara mulai order?",
    answer:
      "Hubungi kami lewat WhatsApp dan ceritakan ruang serta kebutuhanmu. Kalau ada, kirim foto, ukuran, atau referensi desain. Kami akan membahas kebutuhan dan langkah selanjutnya bersama.",
  },
  {
    question: "Bisa konsultasi dulu sebelum memutuskan?",
    answer:
      "Tentu. Kamu bisa bertanya dan membahas ide, kebutuhan ruang, serta gambaran pengerjaan lewat WhatsApp sebelum menentukan langkah berikutnya.",
  },
  {
    question: "Apakah prosesnya aman dan transparan?",
    answer:
      "Ya. Kami mengutamakan rasa aman lewat komunikasi yang terbuka. Kamu bisa bertemu tim langsung di lokasi sesuai jadwal; desain, material, lingkup pekerjaan, dan estimasi biaya dibahas bersama sebelum disepakati.",
  },
  {
    question: "Bagaimana menentukan biaya pengerjaan?",
    answer:
      "Biaya menyesuaikan ukuran ruang, desain, material, dan lingkup pekerjaan. Setelah kebutuhan lebih jelas, rincian estimasi dibahas terbuka sebelum pengerjaan dimulai.",
  },
  {
    question: "Bisa bertemu langsung untuk membahas proyek?",
    answer:
      "Bisa. Hubungi kami untuk mengatur waktu bertemu, termasuk di lokasi proyek, supaya kondisi ruang dan kebutuhanmu bisa dibahas langsung.",
  },
  {
    question: "Apa yang perlu disiapkan untuk konsultasi?",
    answer:
      "Jika tersedia, siapkan foto ruangan, ukuran, dan contoh desain yang kamu suka. Belum punya semuanya juga tidak masalah; ceritakan dulu kebutuhan dan ide yang sudah ada.",
  },
];

export default function FaqSection() {
  return (
    <section
      className="faq-section"
      data-reveal
      aria-labelledby="faq-title"
    >
      <div className="faq-section__inner">
        <header className="faq-section__intro">
          <p>FAQ · PERTANYAAN UMUM</p>
          <h2 id="faq-title">Lebih jelas sebelum mulai.</h2>
          <span>
            Cari tahu cara konsultasi, proses pengerjaan, dan hal-hal yang bisa
            dibicarakan bersama.
          </span>
          <a
            className="faq-section__cta"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle aria-hidden="true" size={18} />
            <span>Tanya langsung via WhatsApp</span>
            <span aria-hidden="true">↗</span>
          </a>
        </header>

        <div className="faq-section__list">
          {questions.map(({ question, answer }) => (
            <details className="faq-section__item" key={question}>
              <summary>
                <span>{question}</span>
                <span className="faq-section__toggle" aria-hidden="true">
                  +
                </span>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
