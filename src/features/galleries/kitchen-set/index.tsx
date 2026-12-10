import CategoryGallery from "../../../components/gallery/CategoryGallery";
import "./styles.css";

const photos = [
  "4a5e0b28-4c64-45c8-9612-5d6d0b36cd0c.jpg",
  "26c310d4-7018-43a6-9548-ef6db09461e5.jpg",
  "33d49001-b0b8-4a9c-a48f-6e6c292b08ae.jpg",
  "34ddf0ec-0734-4065-9609-3af1e6497728.jpg",
  "7014ca01-29eb-4362-90e2-e0bd11a2d788.jpg",
  "920412fe-c237-48fc-a194-b4640259a029.jpg",
  "IMG_5215.JPG",
  "IMG_5617.JPG",
  "IMG_8135.JPG",
  "IMG_8138.JPG",
  "IMG_8139.JPG",
  "IMG_9898.JPG",
  "IMG_9899.JPG",
  "IMG_9901.JPG",
  "a75c6883-3088-4d01-ac53-0481d088dde9.jpg",
  "ab24c91f-ee00-4a4b-9faf-9c0ed3d3bb26.jpg",
  "b73ddeaf-eee4-4c6d-89f1-408792850e22.jpg",
  "c05e3ed9-a246-4d42-9f5f-f32c7d1699f6.jpg",
  "cd07ac38-ec2d-479f-b311-fb05c32a3f5e.jpg",
  "d2e944e9-e1a6-45c7-b609-5a92740402e0.jpg",
  "d8ecaf44-dd5d-430f-ab18-020f2f509151.jpg",
  "e7fed1b5-1fcd-40b0-b0c5-ab99ce9601f1.jpg",
  "e87e32df-4dba-4774-8629-88bd7d114398.jpg",
  "eec47827-dda3-4e0a-8163-b66426ea0d96.jpg",
].map((file) => `/kitchen-set/${file}`);

export default function KitchenSetGallery() {
  return (
    <CategoryGallery
      id="kitchen-set"
      number="01"
      title="Kitchen Set"
      description="Tata ruang, penyimpanan, dan material yang dirancang untuk menemani aktivitas sehari-hari."
      photos={photos}
      className="category-gallery--kitchen"
    />
  );
}
