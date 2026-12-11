import Image from "next/image";

export function InsightCover({
  image,
  alt,
  sizes,
  priority = false,
}: {
  image?: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}) {
  if (image) {
    return (
      <Image
        src={image}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
        unoptimized={image.includes("a.storyblok.com")}
      />
    );
  }

  return (
    <div className="absolute inset-0 bg-[#FFF6F1]" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('/logo-svg-pattern.svg')",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      />
    </div>
  );
}
