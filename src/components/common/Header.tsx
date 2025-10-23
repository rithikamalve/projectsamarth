import Image from "next/image";
import { Leaf } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Header() {
  const headerImage = PlaceHolderImages.find(img => img.id === 'header-image');

  return (
    <header className="relative w-full h-48 md:h-64">
      {headerImage && (
        <Image
          src={headerImage.imageUrl}
          alt={headerImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={headerImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
      <div className="relative h-full flex flex-col justify-end p-6 md:p-8">
        <div className="flex items-center gap-3">
          <div className="bg-primary/80 backdrop-blur-sm p-3 rounded-lg">
            <Leaf className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.5)'}}>
            KrishiMitra
          </h1>
        </div>
        <p className="mt-2 text-lg md:text-xl text-white/90 max-w-2xl" style={{textShadow: '1px 1px 2px rgba(0,0,0,0.7)'}}>
          An intelligent Q&A system for India's agricultural economy and climate data.
        </p>
      </div>
    </header>
  );
}
