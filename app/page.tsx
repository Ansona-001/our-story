import path from "path";
import fs from "fs";
import Hero from "./components/Hero";
import Story from "./components/Story";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";

export default function Home() {
  const imagesDir = path.join(process.cwd(), "public/images/gallery");
  const files = fs.readdirSync(imagesDir);

  files.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  const images = files.map((file) => `/images/gallery/${file}`);

  return (
    <>
      <Hero />
      <Story />
      <Gallery images={images} />
      <Footer />
    </>
  );
}
