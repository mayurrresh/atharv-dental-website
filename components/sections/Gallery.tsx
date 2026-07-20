import GalleryCard from "@/components/cards/GalleryCard";
import SectionHeader from "@/components/common/SectionHeader";

import { gallery } from "@/constants/gallery";

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="bg-white py-24"
    >
      <div className="container-width">

        <SectionHeader
          badge="Gallery"
          title="Take a Look"
          highlight="Inside Our Clinic"
          description="Explore our modern facilities, advanced equipment, and welcoming environment designed to provide exceptional patient care."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, index) => (
            <GalleryCard
              key={index}
              item={item}
            />
          ))}
        </div>

      </div>
    </section>
  );
}