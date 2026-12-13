"use client";

import { usePathname } from "next/navigation";
import Footer from "@/components/layout/footer";

export default function SiteFooter() {
  const pathname = usePathname();
  if (pathname.startsWith("/dashboard") || pathname.startsWith("/admin")) {
    return null;
  }
  return <Footer />;
}
