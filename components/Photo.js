import Image from "next/image";

export default function Photo({ src, alt, width, height, caption }) {
  return (
    <figure className="photo">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 720px) 100vw, 672px"
      />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
