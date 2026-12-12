import Image from 'next/image';
import duotone from '@/public/img/rohit-duotone.png';
import color from '@/public/img/rohit-color.webp';

/** Dithered duotone portrait that switches to the original colours on hover / keyboard focus (§3.6). */
export function Portrait({ alt, caption }: { alt: string; caption: string }) {
  return (
    <figure className="portrait group">
      <div
        tabIndex={0}
        className="border-line bg-raised relative aspect-[4/5] overflow-hidden border outline-offset-4"
        aria-label={alt}
        role="img"
      >
        <Image
          src={duotone}
          alt=""
          sizes="(min-width: 768px) 300px, 80vw"
          className="absolute inset-0 h-full w-full object-cover [image-rendering:pixelated]"
          unoptimized
        />
        <Image
          src={color}
          alt=""
          sizes="(min-width: 768px) 300px, 80vw"
          className="portrait-color absolute inset-0 h-full w-full object-cover"
        />
      </div>
      <figcaption className="border-yellow text-muted mt-3 border-l-2 pl-3 font-mono text-xs leading-relaxed">
        {caption}
      </figcaption>
    </figure>
  );
}
