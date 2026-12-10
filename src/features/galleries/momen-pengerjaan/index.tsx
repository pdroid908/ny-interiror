import CategoryGallery from "../../../components/gallery/CategoryGallery";
import "./styles.css";

const photos = [
  "IMG_5235.jpg",
  "IMG_5761.JPG",
  "IMG_5790.JPG",
  "IMG_6881.JPG",
  "IMG_9386.jpg",
  "f2939236-4776-4aaa-a6d0-1934008b1c1a.jpg",
].map((file) => `/saat-kerja/${file}`);

export default function WorkMomentsGallery() {
  return (
    <CategoryGallery
      id="momen-pengerjaan"
      number="08"
      title="Momen Pengerjaan"
      description="Dokumentasi proses di lapangan, dari persiapan hingga detail interior terpasang."
      photos={photos}
      className="category-gallery--work"
    />
  );
}
