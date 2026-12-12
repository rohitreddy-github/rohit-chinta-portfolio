import Image from 'next/image';
import color from '@/public/img/rohit-color.webp';

/** Original photo, softly rounded, inside a slim black-red-gold (German flag) frame. */
export function Portrait({ alt, caption }: { alt: string; caption: string }) {
  return (
    <figure className="portrait">
      <div className="portrait-frame">
        <Image
          src={color}
          alt={alt}
          sizes="(min-width: 768px) 300px, 80vw"
          className="block aspect-[4/5] h-full w-full object-cover"
          priority={false}
        />
      </div>
      <figcaption className="border-yellow text-muted mt-3 border-l-2 pl-3 font-mono text-xs leading-relaxed">
        {caption}
      </figcaption>
    </figure>
  );
}
