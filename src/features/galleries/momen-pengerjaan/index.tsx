import CategoryGallery from "../../../components/gallery/CategoryGallery";
import "./styles.css";

const photos = [
  "IMG_5235.webp",
  "IMG_5761.webp",
  "IMG_5790.webp",
  "IMG_6881.webp",
  "IMG_9386.webp",
  "f2939236-4776-4aaa-a6d0-1934008b1c1a.webp",
].map((file) => `/saat-kerja/${file}`);

export default function WorkMomentsGallery() {
  return (
    <CategoryGallery
      id="momen-pengerjaan"
      number="08"
      title="Proses Pengerjaan"
      description="Foto ini menunjukkan proses kerja kami di lokasi, bukan hanya hasil akhirnya. Kamu bisa melihat langsung kerapian pemasangan dan detail yang kami kerjakan."
      photos={photos}
      className="category-gallery--work"
    />
  );
}
