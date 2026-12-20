import Image from "next/image";
import Link from "next/link";
import DesktopNavLinks from "./desktop-nav-links";
import NavbarStickyDesktopWrapper from "./navbar-sticky-desktop/wrapper";

export default function NavbarDesktop() {
  return (
    <>
      <NavbarStickyDesktopWrapper />
      <nav className="relative top-0 left-0 z-[100] block w-full bg-[#1A1614]">
        <div className="container mx-auto px-6 xl:px-12">
          <div className="flex items-center justify-between py-5">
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
    </>
  );
}
