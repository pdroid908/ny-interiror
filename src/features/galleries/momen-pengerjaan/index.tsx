import CategoryGallery from "../../../components/gallery/CategoryGallery";
import "./styles.css";

const photos = [
  "proses-kerja-pemasangan-panel-dinding-02.webp",
  "proses-kerja-pemasangan-meja-kabinet-03.webp",
  "proses-kerja-finishing-dapur-04.webp",
  "proses-kerja-pemasangan-panel-kamar-05.webp",
  "proses-kerja-produksi-kabinet-workshop-06.webp",
  "proses-kerja-pemasangan-kabinet-dapur-01.webp",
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
