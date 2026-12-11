import CategoryGallery from "../../../components/gallery/CategoryGallery";
import "./styles.css";

const photos = [
  "lemari-putih-meja-kerja-etalase-kaca-01.webp",
  "lemari-kayu-cokelat-rak-berlampu-02.webp",
  "lemari-hitam-rak-kaca-berlampu-07.webp",
  "lemari-putih-pintu-panel-08.webp",
  "lemari-putih-aksen-kayu-terang-09.webp",
  "lemari-walk-in-kabinet-putih-10.webp",
  "lemari-putih-etalase-kaca-meja-rias-03.webp",
  "lemari-pintu-geser-cermin-bulat-04.webp",
  "lemari-meja-rias-rak-berlampu-05.webp",
  "lemari-abu-meja-rias-cermin-06.webp",
].map((file) => `/lemari/${file}`);

export default function LemariGallery() {
  return (
    <CategoryGallery
      id="lemari"
      number="04"
      title="Lemari Custom"
      description="Lemari custom mengikuti ukuran ruang dan barang yang perlu disimpan. Pembagian dalamnya dibicarakan sejak awal, supaya hasilnya rapi dan benar-benar terpakai."
      photos={photos}
      className="category-gallery--lemari"
    />
  );
}
