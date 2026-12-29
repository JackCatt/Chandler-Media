import Image from "next/image";

/* The soft blur at the foot of a photo card, where the name sits. It's a second,
   blurred copy of the still (same file, so nothing extra to download), which also
   hides any captions burnt into the picture. */
export default function PhotoBlur({ src, position, sizes }: { src: string; position?: string; sizes: string }) {
  return (
    <div className="photo-blur" aria-hidden="true">
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        draggable={false}
        unoptimized={src.startsWith("http")}
        className="object-cover"
        style={{ objectPosition: position }}
      />
    </div>
  );
}
