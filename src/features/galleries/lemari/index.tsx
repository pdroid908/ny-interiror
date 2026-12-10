import CategoryGallery from "../../../components/gallery/CategoryGallery";
import "./styles.css";

const photos = [
  "21d9fd77-c20e-4275-9af9-f024f3877370.JPG",
  "3717f8d4-f9b6-4583-9d5b-c43290245626.jpg",
  "IMG_0255.JPG",
  "IMG_4233.jpg",
  "IMG_4427.JPG",
  "IMG_4560.JPG",
  "b84b2bed-431c-42b7-98bd-933766ee96d7.jpg",
  "dae746b9-1c53-40c0-b87e-8f83ed7de52b.jpg",
  "ef3305cb-7800-4703-beaf-54259f65ec39.jpg",
  "f991fe91-5a06-4c9b-899a-f1752b8e33c0.JPG",
].map((file) => `/lemari/${file}`);

export default function LemariGallery() {
  return (
    <CategoryGallery
      id="lemari"
      number="04"
      title="Lemari Custom"
      description="Solusi penyimpanan yang memaksimalkan ruang tanpa mengabaikan karakter desain."
      photos={photos}
      className="category-gallery--lemari"
    />
  );
}
