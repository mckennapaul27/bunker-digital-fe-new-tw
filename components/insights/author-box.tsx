import Image from "next/image";

export const AUTHOR = {
  name: "Paul McKenna",
  role: "Founder, Bunker Digital",
  photo: "/paul-mckenna.png",
  bio: "Founder of Bunker Digital, an independent web design and digital marketing agency based in Stockport and working with businesses across the UK.",
};

export function AuthorPhoto({ className }: { className: string }) {
  return (
    <span
      className={`relative block shrink-0 overflow-hidden rounded-full ${className}`}
    >
      <Image
        src={AUTHOR.photo}
        alt={AUTHOR.name}
        fill
        sizes="56px"
        className="object-cover"
      />
    </span>
  );
}

export default function AuthorBox() {
  return (
    <div className="mt-6 grid grid-cols-[44px_minmax(0,1fr)] items-center gap-3.5 rounded-[2px] border border-[#F0E2D9] p-[18px] lg:mt-12 lg:grid-cols-[56px_minmax(0,1fr)] lg:gap-[18px] lg:p-7">
      <AuthorPhoto className="size-11 lg:size-14" />
      <div className="flex flex-col gap-1 lg:gap-1">
        <span className="font-heading text-[15px] font-bold text-[#1A1614] lg:text-[17px]">
          {AUTHOR.name}
        </span>
        <p className="font-body text-[13px] leading-[1.5] text-[#4A4440] lg:text-sm">
          {AUTHOR.bio}
        </p>
      </div>
    </div>
  );
}
