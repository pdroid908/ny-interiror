import CategoryGallery from "../../../components/gallery/CategoryGallery";
import "./styles.css";

const photos = [
  "backdrop-tv-panel-putih-bilah-kayu-01.webp",
  "backdrop-tv-rak-display-berlampu-04.webp",
  "backdrop-tv-panel-abu-kabinet-05.webp",
  "backdrop-tv-panel-tv-terpasang-06.webp",
  "backdrop-tv-panel-bilah-tv-konsol-07.webp",
  "backdrop-tv-panel-abu-rak-berlampu-02.webp",
  "backdrop-tv-panel-marmer-bilah-kayu-03.webp",
].map((file) => `/backdrop-tv/${file}`);

export default function TvBackdropGallery() {
  return (
    <CategoryGallery
      id="backdrop-tv"
      number="06"
      title="Backdrop TV"
      description="Backdrop TV kami rancang selaras dengan interior rumah, dengan panel dan kabinet sesuai kebutuhan. Pengerjaannya rapi, bukan sekadar mengejar tampilan."
      photos={photos}
      className="category-gallery--tv-backdrop"
    />
  );
}
