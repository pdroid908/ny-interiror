import CategoryGallery from "../../../components/gallery/CategoryGallery";
import "./styles.css";

const photos = [
  "0e498776-48b1-4d8a-b3a1-23f9a3f00092.webp",
  "8cd1e037-0166-479a-9a75-ac2c96087fad.webp",
  "067bd688-a7c8-4f1c-b066-8013e8a086e0.webp",
  "727baed4-a72c-4d61-8939-378bded46ea0.webp",
  "4134dd11-d8dc-40a6-be62-0ef6003e1e85.webp",
  "IMG_8177.webp",
  "IMG_8179.webp",
  "ecdfff2b-979f-4d63-a817-25c334106f76.webp",
  "fe7a1575-85e5-4544-a97d-24884ce1d804.webp",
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
