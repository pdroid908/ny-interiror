import CategoryGallery from "../../../components/gallery/CategoryGallery";
import "./styles.css";

const photos = [
  "2ba6b154-d474-4bf0-9627-4f6a66b7c5c1.jpg",
  "2d6a812a-ed4a-4cb2-b471-72276c48f738.jpg",
  "IMG_5767.JPG",
  "IMG_5768.JPG",
  "IMG_6875.JPG",
  "edd99ee5-83c8-4de4-b501-2c4372743300.jpg",
  "f31cd29f-ac46-4edd-9fea-eb81b2fc9728.jpg",
].map((file) => `/wastafel-wc/${file}`);

export default function BathroomGallery() {
  return (
    <CategoryGallery
      id="wastafel-wc"
      number="07"
      title="Wastafel & WC"
      description="Detail kamar mandi yang mengutamakan fungsi, kebersihan, dan material yang tepat."
      photos={photos}
      className="category-gallery--bathroom"
    />
  );
}
