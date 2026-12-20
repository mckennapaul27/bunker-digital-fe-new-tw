"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import DesktopNavLinks from "../desktop-nav-links";

export default function StickyNavbar() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsVisible(scrollTop > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isMounted) return null;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[120] border-b border-[var(--color-simple)] bg-[#1A1614] shadow-lg transition-all duration-300 ease-out ${
        isVisible
          ? "transform translate-y-0 opacity-100"
          : "pointer-events-none transform -translate-y-full opacity-0"
      }`}
    >
      <div className="container mx-auto px-6 xl:px-12">
        <div className="flex items-center justify-between py-3">
          {/* Logo Section */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <Image
                src="/bunker-digital-logo-1.svg"
                alt="Bunker Digital"
                width={218}
                height={33}
                className="h-auto"
                priority
              />
            </Link>
          </div>

          <DesktopNavLinks />
        </div>
      </div>
    </nav>
  );
}
