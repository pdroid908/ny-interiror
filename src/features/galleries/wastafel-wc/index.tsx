import CategoryGallery from "../../../components/gallery/CategoryGallery";
import "./styles.css";

const photos = [
  "wastafel-kabinet-kayu-cermin-susun-01.webp",
  "wastafel-kabinet-mesin-cuci-02.webp",
  "wastafel-meja-kayu-cermin-bulat-05.webp",
  "wastafel-kabinet-abu-cermin-bulat-06.webp",
  "wastafel-kabinet-gantung-panel-abu-07.webp",
  "wastafel-kabinet-gantung-cermin-bulat-03.webp",
  "wastafel-meja-basin-bingkai-kayu-04.webp",
].map((file) => `/wastafel-wc/${file}`);

export default function BathroomGallery() {
  return (
    <CategoryGallery
      id="wastafel-wc"
      number="07"
      title="Wastafel & WC"
      description="Kabinet wastafel kami sesuaikan dengan ukuran kamar mandi. Perlengkapan harian jadi punya tempat, sementara area tetap praktis dibersihkan."
      photos={photos}
      className="category-gallery--bathroom"
    />
  );
}
