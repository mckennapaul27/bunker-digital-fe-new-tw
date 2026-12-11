export default function BeforeAfterCaption({ caption }: { caption?: string }) {
  if (!caption) return null;

  return (
    <p className="mt-3 flex gap-2.5 text-left text-[13px] leading-normal text-[#6B615B] lg:text-sm">
      <span
        aria-hidden="true"
        className="mt-[9px] h-0.5 w-4 shrink-0 bg-[#FA7D54]"
      />
      {caption}
    </p>
  );
}
