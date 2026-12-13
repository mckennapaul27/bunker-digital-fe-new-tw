"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";

const WhatsAppBtn = dynamic(() => import("@/components/layout/whatsapp-btn"), {
  ssr: false,
});

export default function WhatsAppBtnWrapper() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);
  const hide =
    pathname.startsWith("/dashboard") || pathname.startsWith("/admin");

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  if (hide || !isVisible) return null;

  return <WhatsAppBtn />;
}
