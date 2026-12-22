import path from "path";
import fs from "fs";
import Hero from "./components/Hero";
import Story from "./components/Story";
import Gallery, { type Album } from "./components/Gallery";
import Footer from "./components/Footer";

const IMAGE_EXT = /\.(jpe?g|png|webp|avif|gif)$/i;
const byName = (a: string, b: string) =>
  a.localeCompare(b, undefined, { numeric: true });

// "02-pre-wedding-shoot" -> "Pre Wedding Shoot", "03 Pre-Wedding Shoot" -> "Pre-Wedding Shoot".
// A leading number only sets the order and is dropped from the title.
function albumTitle(folder: string) {
  let name = folder.replace(/^\d+[\s._-]*/, "");
  if (!name.includes(" ")) name = name.replace(/[-_]+/g, " ");
  return name.replace(/(^|\s)\S/g, (c) => c.toUpperCase());
}

function listImages(dir: string, urlBase: string) {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((f) => f.isFile() && IMAGE_EXT.test(f.name))
    .map((f) => f.name)
    .sort(byName)
    .map((name) => `${urlBase}/${encodeURIComponent(name)}`);
}

// Each folder inside public/images/gallery is an album. Empty folders are skipped.
function loadAlbums(): Album[] {
  const root = path.join(process.cwd(), "public/images/gallery");
  const folders = fs
    .readdirSync(root, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort(byName);

  return folders
    .map((folder) => ({
      title: albumTitle(folder),
      images: listImages(
        path.join(root, folder),
        `/images/gallery/${encodeURIComponent(folder)}`
      ),
    }))
    .filter((album) => album.images.length > 0);
}

export default function Home() {
  const albums = loadAlbums();

  return (
    <>
      <Hero />
      <Story />
      <Gallery albums={albums} />
      <Footer />
    </>
  );
}
