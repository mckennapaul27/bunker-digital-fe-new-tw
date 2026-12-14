import Image from "next/image";
import Link from "next/link";
import HamburgerIcon from "./hamburger-icon";

export default function NavbarTouchStatic() {
  return (
    <div className="relative z-[100] top-0 left-0 w-full">
      <nav className="bg-[#1A1614]">
        <div className="container mx-auto px-6 xl:px-12">
          <div className="flex items-center justify-between py-4">
            {/* Logo Section */}
            <Link href="/" className="flex items-center">
              <Image
                src="/bunker-digital-logo-1.svg"
                alt="Bunker Digital"
                width={247}
                height={38}
                className="h-7 sm:h-8 w-auto"
                priority
              />
            </Link>

            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded="false"
              className="text-white"
            >
              <HamburgerIcon />
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}
