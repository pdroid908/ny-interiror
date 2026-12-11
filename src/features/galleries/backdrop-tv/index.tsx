import CategoryGallery from "../../../components/gallery/CategoryGallery";
import "./styles.css";

const photos = [
  "260396aa-e98b-407a-93df-c74570bfadc0.webp",
  "IMG_0259.webp",
  "IMG_0273.webp",
  "IMG_0291.webp",
  "IMG_5635.webp",
  "c04b66b5-6c2c-4fe4-8caa-e51377b86195.webp",
  "e595364a-a125-4cbb-8fcc-ae2dd7a0a1f2.webp",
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
