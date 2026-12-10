import CategoryGallery from "../../../components/gallery/CategoryGallery";
import "./styles.css";

const photos = [
  "97fdc1ac-18a8-4047-8276-45ceb8bf3cbd.jpg",
  "103cf49b-d521-47da-be1a-f6e212f5b1e3.jpg",
  "716bf415-057c-42fa-b015-1cb2c7584ff1.jpg",
  "793e77f5-3c1a-4906-b559-6a2fc3ffa81d.jpg",
  "IMG_6854.JPG",
  "IMG_8136.JPG",
  "IMG_8137.JPG",
  "IMG_8538.JPG",
  "IMG_8539.JPG",
  "c9b165d9-8b40-4109-930a-32c5cc17d73a.jpg",
  "ca35ad06-e7a4-40e7-8bf0-7a02e65d4f3f.jpg",
].map((file) => `/livingroom/${file}`);

export default function LivingRoomGallery() {
  return (
    <CategoryGallery
      id="ruang-keluarga"
      number="03"
      title="Ruang Keluarga"
      description="Area berkumpul dengan komposisi furnitur dan detail interior yang terasa menyatu."
      photos={photos}
      className="category-gallery--living"
    />
  );
}
