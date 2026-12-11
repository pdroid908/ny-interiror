import CategoryGallery from "../../../components/gallery/CategoryGallery";
import "./styles.css";

const photos = [
  "kabinet-bawah-tangga-pintu-anyaman-kayu-02.webp",
  "kabinet-bawah-tangga-pintu-anyaman-terang-05.webp",
  "kabinet-bawah-tangga-laci-abu-01.webp",
  "kabinet-bawah-tangga-rak-lampu-hangat-04.webp",
  "kabinet-bawah-tangga-laci-abu-bertingkat-03.webp",
  "kabinet-bawah-tangga-laci-putih-abu-08.webp",
  "kabinet-bawah-tangga-laci-sudut-abu-09.webp",
  "kabinet-bawah-tangga-rak-terbuka-06.webp",
  "kabinet-bawah-tangga-kabinet-sudut-07.webp",
].map((file) => `/kabinet-bawahtangga-area/${file}`);

export default function StairCabinetGallery() {
  return (
    <CategoryGallery
      id="kabinet-bawah-tangga"
      number="05"
      title="Kabinet Bawah Tangga"
      description="Ruang bawah tangga kami ubah jadi penyimpanan yang pas dengan bentuknya. Ukuran dan pembagian kabinet dibicarakan sejak awal agar hasilnya rapi tanpa mengganggu jalan."
      photos={photos}
      className="category-gallery--stair-cabinet"
    />
  );
}
