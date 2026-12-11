import CategoryGallery from "../../../components/gallery/CategoryGallery";
import "./styles.css";

const photos = [
  "kitchen-set-meja-marmer-hitam-double-sink-04.webp",
  "kitchen-set-kabinet-abu-meja-putih-01.webp",
  "kitchen-set-rak-kayu-kabinet-putih-02.webp",
  "kitchen-set-kabinet-cokelat-meja-putih-03.webp",
  "kitchen-set-kabinet-putih-backsplash-abu-05.webp",
  "kitchen-set-dapur-lorong-kayu-gelap-06.webp",
  "kitchen-set-kabinet-abu-meja-putih-panjang-17.webp",
  "kitchen-set-dapur-sudut-putih-abu-18.webp",
  "kitchen-set-kabinet-krem-meja-pulau-19.webp",
  "kitchen-set-kabinet-kayu-hitam-meja-pulau-20.webp",
  "kitchen-set-kabinet-krem-sudut-21.webp",
  "kitchen-set-kabinet-abu-lampu-hangat-22.webp",
  "kitchen-set-kabinet-cokelat-lampu-hangat-23.webp",
  "kitchen-set-laci-dapur-terbuka-24.webp",
  "kitchen-set-kabinet-kayu-lampu-hangat-07.webp",
  "kitchen-set-kabinet-putih-cokelat-sudut-08.webp",
  "kitchen-set-meja-pulau-kayu-gelap-09.webp",
  "kitchen-set-kabinet-hitam-putih-lampu-10.webp",
  "kitchen-set-meja-kompor-kayu-11.webp",
  "kitchen-set-kabinet-oven-tanam-12.webp",
  "kitchen-set-kabinet-cokelat-hitam-13.webp",
  "kitchen-set-kabinet-abu-bilah-kayu-14.webp",
  "kitchen-set-meja-dapur-dan-kompor-15.webp",
  "kitchen-set-detail-kabinet-dapur-16.webp",
].map((file) => `/kitchen-set/${file}`);

export default function KitchenSetGallery() {
  return (
    <CategoryGallery
      id="kitchen-set"
      number="01"
      title="Set Dapur"
      description="Kitchen set modern kami sesuaikan dengan ukuran dapur dan kebiasaanmu. Tata letaknya dibuat rapi agar memasak lebih nyaman setiap hari."
      photos={photos}
      className="category-gallery--kitchen"
    />
  );
}
