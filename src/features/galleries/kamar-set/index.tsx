import CategoryGallery from "../../../components/gallery/CategoryGallery";
import "./styles.css";

const photos = [
  "4ebedf1b-874e-4fa0-b59c-2486512d09b5.webp",
  "5c086ddd-2d0f-46b6-97dc-576f066a90f8.webp",
  "08a4b347-2fc7-42e0-8495-01752bdb348f.webp",
  "25b53ccc-a86d-442e-85ad-fa9517a5cb30.webp",
  "92dc0d25-70a6-47ef-ad23-36d26decdc18.webp",
  "1674fed7-d626-42f2-b823-b057057393df.webp",
  "IMG_0224.webp",
  "IMG_0254.webp",
  "IMG_1976.webp",
  "IMG_1978.webp",
  "IMG_1979.webp",
  "IMG_1980.webp",
  "IMG_5620.webp",
  "IMG_6876.webp",
  "IMG_9900.webp",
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
