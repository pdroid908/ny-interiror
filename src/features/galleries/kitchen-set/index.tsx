import CategoryGallery from "../../../components/gallery/CategoryGallery";
import "./styles.css";

const photos = [
  "4a5e0b28-4c64-45c8-9612-5d6d0b36cd0c.webp",
  "26c310d4-7018-43a6-9548-ef6db09461e5.webp",
  "33d49001-b0b8-4a9c-a48f-6e6c292b08ae.webp",
  "34ddf0ec-0734-4065-9609-3af1e6497728.webp",
  "7014ca01-29eb-4362-90e2-e0bd11a2d788.webp",
  "920412fe-c237-48fc-a194-b4640259a029.webp",
  "IMG_5215.webp",
  "IMG_5617.webp",
  "IMG_8135.webp",
  "IMG_8138.webp",
  "IMG_8139.webp",
  "IMG_9898.webp",
  "IMG_9899.webp",
  "IMG_9901.webp",
  "a75c6883-3088-4d01-ac53-0481d088dde9.webp",
  "ab24c91f-ee00-4a4b-9faf-9c0ed3d3bb26.webp",
  "b73ddeaf-eee4-4c6d-89f1-408792850e22.webp",
  "c05e3ed9-a246-4d42-9f5f-f32c7d1699f6.webp",
  "cd07ac38-ec2d-479f-b311-fb05c32a3f5e.webp",
  "d2e944e9-e1a6-45c7-b609-5a92740402e0.webp",
  "d8ecaf44-dd5d-430f-ab18-020f2f509151.webp",
  "e7fed1b5-1fcd-40b0-b0c5-ab99ce9601f1.webp",
  "e87e32df-4dba-4774-8629-88bd7d114398.webp",
  "eec47827-dda3-4e0a-8163-b66426ea0d96.webp",
].map((file) => `/kitchen-set/${file}`);

export default function KitchenSetGallery() {
  return (
    <CategoryGallery
      id="kitchen-set"
      number="01"
      title="Set Dapur"
      description="Kitchen set modern kami sesuaikan dengan ukuran dapur dan kebiasaanmu. Tata letaknya dibuat rapi agar memasak lebih nyaman setiap hari."
      photos={photos}
      className="category-gallery--kitchen"
    />
  );
}
