import CategoryGallery from "../../../components/gallery/CategoryGallery";
import "./styles.css";

const photos = [
  "4ebedf1b-874e-4fa0-b59c-2486512d09b5.jpg",
  "5c086ddd-2d0f-46b6-97dc-576f066a90f8.jpg",
  "08a4b347-2fc7-42e0-8495-01752bdb348f.jpg",
  "25b53ccc-a86d-442e-85ad-fa9517a5cb30.jpg",
  "92dc0d25-70a6-47ef-ad23-36d26decdc18.jpg",
  "1674fed7-d626-42f2-b823-b057057393df.jpg",
  "IMG_0224.JPG",
  "IMG_0254.JPG",
  "IMG_1976.JPG",
  "IMG_1978.JPG",
  "IMG_1979.JPG",
  "IMG_1980.JPG",
  "IMG_5620.JPG",
  "IMG_6876.JPG",
  "IMG_9900.JPG",
].map((file) => `/kamarset/${file}`);

export default function KamarSetGallery() {
  return (
    <CategoryGallery
      id="kamar-set"
      number="02"
      title="Kamar Set"
      description="Furnitur kamar yang memadukan penyimpanan, fungsi, dan suasana istirahat yang nyaman."
      photos={photos}
      className="category-gallery--kamar"
    />
  );
}
