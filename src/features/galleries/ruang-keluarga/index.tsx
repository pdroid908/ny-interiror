import CategoryGallery from "../../../components/gallery/CategoryGallery";
import "./styles.css";

const photos = [
  "ruang-keluarga-panel-tv-kayu-terang-04.webp",
  "ruang-keluarga-panel-tv-kayu-putih-01.webp",
  "ruang-keluarga-panel-bilah-kayu-02.webp",
  "ruang-keluarga-panel-tv-bilah-rak-03.webp",
  "ruang-keluarga-panel-dinding-krem-07.webp",
  "ruang-keluarga-rak-kayu-dan-tv-08.webp",
  "ruang-keluarga-rak-buku-built-in-09.webp",
  "ruang-keluarga-panel-bilah-tv-10.webp",
  "ruang-keluarga-panel-bilah-konsol-kayu-11.webp",
  "ruang-keluarga-panel-tv-kayu-gelap-05.webp",
  "ruang-keluarga-panel-tv-lampu-hangat-06.webp",
].map((file) => `/livingroom/${file}`);

export default function LivingRoomGallery() {
  return (
    <CategoryGallery
      id="ruang-keluarga"
      number="03"
      title="Ruang Keluarga"
      description="Area TV dan penyimpanan dibuat menyatu dengan ruang keluarga. Detail pemasangan rapi, jadi ruang tetap modern dan nyaman untuk berkumpul."
      photos={photos}
      className="category-gallery--living"
    />
  );
}
