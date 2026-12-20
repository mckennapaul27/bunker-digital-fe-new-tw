import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { navPackages, navServices, navWork } from "@/lib/nav-services";

const menus = [
  { label: "What we do", items: navServices, width: "w-64" },
  { label: "Packages", items: navPackages, width: "w-80" },
  { label: "Our Work", items: navWork, width: "w-56" },
];

export default function DesktopNavLinks() {
  return (
    <div className="flex items-center gap-8">
      {menus.map((menu) => (
        <div key={menu.label} className="relative group">
          <button
            type="button"
            className="flex cursor-pointer items-center gap-1 text-lg text-white transition-colors hover:text-[var(--color-primary)]"
          >
            {menu.label}
            <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
          </button>
          <div className="invisible absolute top-full left-0 z-[110] pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
            <div
              className={`${menu.width} rounded-lg border border-charcoal/80 bg-[#1A1614] py-2 shadow-lg`}
            >
              {menu.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block cursor-pointer px-4 py-2 text-base text-white transition-colors hover:bg-charcoal/80"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      ))}
      <Button asChild>
        <Link href="/discuss-project">Discuss your project</Link>
      </Button>
    </div>
  );
}
