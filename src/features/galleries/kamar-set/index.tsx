import CategoryGallery from "../../../components/gallery/CategoryGallery";
import "./styles.css";

const photos = [
  "kamar-set-panel-kepala-ranjang-abu-led-04.webp",
  "kamar-set-ranjang-platform-abu-gelap-05.webp",
  "kamar-set-ranjang-kabinet-abu-01.webp",
  "kamar-set-ranjang-putih-headboard-gelap-03.webp",
  "kamar-set-ranjang-headboard-putih-06.webp",
  "kamar-set-headboard-kayu-dan-meja-rias-02.webp",
  "kamar-set-lemari-dan-meja-rias-putih-07.webp",
  "kamar-set-lemari-panel-putih-08.webp",
  "kamar-set-lemari-cermin-pintu-geser-09.webp",
  "kamar-set-meja-rias-rak-kayu-10.webp",
  "kamar-set-meja-rias-rak-berlampu-11.webp",
  "kamar-set-ranjang-dan-meja-rias-kayu-12.webp",
  "kamar-set-ranjang-lemari-panel-abu-13.webp",
  "kamar-set-ranjang-headboard-panel-gelap-14.webp",
  "kitchen-set-kabinet-abu-bilah-kayu-meja-pulau-15.webp",
].map((file) => `/kamarset/${file}`);

export default function KamarSetGallery() {
  return (
    <CategoryGallery
      id="kamar-set"
      number="02"
      title="Set Kamar"
      description="Kami sesuaikan set kamar dengan ukuran ruang dan kebutuhanmu. Penyimpanan tertata, desain modern, dan kamar tetap nyaman untuk beristirahat."
      photos={photos}
      className="category-gallery--kamar"
    />
  );
}
