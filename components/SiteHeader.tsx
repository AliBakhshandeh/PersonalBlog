"use client";

import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { IconCode, profile } from "@/lib/profile";
import { NavDottedText } from "@/components/NavDottedText";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    document.body.classList.toggle("nav-open", isOpen);

    return () => {
      document.body.classList.remove("nav-open");
    };
  }, [isOpen]);

  // Filter out blog link if blog is disabled
  const isBlogEnabled = process.env.NEXT_PUBLIC_BLOG_ENABLED !== "false";
  const navItems = profile.nav.filter((item) => {
    if (item.label === "Blog" && !isBlogEnabled) {
      return false;
    }
    return true;
  });

  return (
    <header className={cn("site-header", isOpen && "is-open")}>
      <a className="brand" href="/" aria-label="Ali home" onClick={closeMenu}>
        <IconCode size={20} aria-hidden="true" />
        <span>{profile.name}</span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="primary-navigation"
      >
        {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>

      <nav id="primary-navigation" aria-label="Primary navigation">
        {navItems.map((item) => {
          const href = pathname !== "/" && item.href.startsWith("#") ? `/${item.href}` : item.href;

          return (
            <a key={item.label} href={href} onClick={closeMenu} aria-label={item.label}>
              <NavDottedText text={item.label} />
            </a>
          );
        })}
      </nav>
    </header>
  );
}

