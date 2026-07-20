import Image from "next/image";
import { ImageIcon } from "lucide-react";

type GalleryItem = {
  image: string;
  alt: string;
};

type GalleryCardProps = {
  item: GalleryItem;
};

export default function GalleryCard({ item }: GalleryCardProps) {
  if (!item) return null;

  return (
    <div className="group overflow-hidden rounded-3xl">
      <div className="relative flex aspect-[4/3] items-center justify-center bg-slate-100">
        {item.image ? (
          <Image
            src={item.image}
            alt={item.alt}
            fill
            className="object-cover transition duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-100">
              <ImageIcon className="h-10 w-10 text-blue-600" />
            </div>

            <h3 className="mt-4 text-lg font-semibold text-slate-800">
              {item.alt}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Photo will be provided by the clinic
            </p>
          </div>
        )}
      </div>
    </div>
  );
}