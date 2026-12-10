import CategoryGallery from "../../../components/gallery/CategoryGallery";
import "./styles.css";

const photos = [
  "260396aa-e98b-407a-93df-c74570bfadc0.jpg",
  "IMG_0259.JPG",
  "IMG_0273.JPG",
  "IMG_0291.JPG",
  "IMG_5635.JPG",
  "c04b66b5-6c2c-4fe4-8caa-e51377b86195.jpg",
  "e595364a-a125-4cbb-8fcc-ae2dd7a0a1f2.jpg",
].map((file) => `/backdrop-tv/${file}`);

export default function TvBackdropGallery() {
  return (
    <CategoryGallery
      id="backdrop-tv"
      number="06"
      title="Backdrop TV"
      description="Dinding fokus dengan perpaduan panel, pencahayaan, dan tempat penyimpanan."
      photos={photos}
      className="category-gallery--tv-backdrop"
    />
  );
}
