import Image from "next/image";

interface PageHeaderProps {
  headline: string;
  subheadline?: string;
  backgroundImage?: string;
}

export default function PageHeader({
  headline,
  subheadline,
  backgroundImage = "/home_hero.png",
}: PageHeaderProps) {
  return (
    <section className="relative flex items-center">
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage}
          alt=""
          fill
          className="object-cover"
          priority
        />
      </div>
      <div
        className="absolute inset-0 z-10 hidden lg:block"
        style={{ background: "var(--gradient-charcoal)" }}
      />
      <div
        className="absolute inset-0 z-10 block lg:hidden"
        style={{ background: "var(--gradient-charcoal-simple)" }}
      />
      <div className="relative z-20 w-full py-20 lg:py-28">
        <div className="container mx-auto px-6 xl:px-12">
          <h1 className="mb-6 max-w-3xl text-[33px] leading-tight font-bold text-white md:text-4xl lg:text-5xl xl:max-w-5xl xl:text-6xl">
            {headline}
          </h1>
          {subheadline ? (
            <p className="max-w-3xl text-lg leading-relaxed text-white lg:text-xl xl:max-w-5xl xl:text-2xl">
              {subheadline}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
