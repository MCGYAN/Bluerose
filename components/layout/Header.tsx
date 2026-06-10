"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    dropdown: [
      { label: "Company Overview", href: "/about" },
      { label: "Management Team", href: "/about#leadership" },
      { label: "Careers", href: "/about#careers" },
      { label: "FAQs", href: "/about#faqs" },
    ],
  },
  {
    label: "Properties & Development",
    href: "/properties",
    dropdown: [
      { label: "Available Properties", href: "/properties" },
      { label: "Ongoing Developments", href: "/#developments" },
      { label: "Completed Projects", href: "/#developments" },
      { label: "Future Developments", href: "/#developments" },
    ],
  },
  { label: "Services", href: "/services" },
  { label: "Payment Plan", href: "/payment-plan" },
  {
    label: "Media",
    href: "/media",
    dropdown: [
      { label: "News", href: "/media#news" },
      { label: "Project Updates", href: "/media#updates" },
      { label: "Gallery", href: "/media#gallery" },
      { label: "Videos", href: "/media#videos" },
    ],
  },
  { label: "Contact Us", href: "/contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileExpanded(null);
  };

  return (
    <header className={cn("site-header", scrolled && "site-header-scrolled")}>
      <div className="section-container">
        <div className="flex items-center justify-between gap-3 h-16 md:h-[4.25rem]">
          <Logo href="/" size="sm" className="md:hidden" />
          <Logo href="/" size="md" className="hidden md:block" />

          <nav className="hidden xl:flex items-center gap-0.5">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() =>
                  item.dropdown && setOpenDropdown(item.label)
                }
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-text/80 hover:text-primary rounded-md transition-colors"
                >
                  {item.label}
                  {item.dropdown && (
                    <ChevronDown
                      className={cn(
                        "w-3.5 h-3.5 opacity-50 transition-transform duration-150",
                        openDropdown === item.label && "rotate-180"
                      )}
                    />
                  )}
                </Link>
                {item.dropdown && openDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-1 w-52 bg-white rounded-lg border border-border py-1.5 z-50 shadow-card">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        className="block px-4 py-2 text-sm text-text/75 hover:text-primary hover:bg-background transition-colors"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="hidden xl:block shrink-0">
            <Button href="/contact#site-visit" size="sm">
              Book Site Visit
            </Button>
          </div>

          <div className="flex items-center gap-1 xl:hidden">
            <Button
              href="/contact#site-visit"
              size="sm"
              className="hidden sm:inline-flex text-xs px-3 min-h-[40px]"
            >
              Book Visit
            </Button>
            <button
              type="button"
              className="p-2.5 rounded-md hover:bg-background min-h-[44px] min-w-[44px] flex items-center justify-center"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="w-6 h-6 text-text" />
              ) : (
                <Menu className="w-6 h-6 text-text" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 top-16 bg-black/30 z-40 xl:hidden"
            onClick={closeMobile}
            aria-hidden="true"
          />
          <div className="fixed inset-x-0 top-16 bottom-0 z-50 xl:hidden bg-white border-t border-border overflow-y-auto overscroll-contain">
            <nav className="section-container py-4 pb-8">
              {navItems.map((item) => (
                <div key={item.label} className="border-b border-border last:border-0">
                  {item.dropdown ? (
                    <>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between px-1 py-3.5 text-sm font-medium text-text"
                        onClick={() =>
                          setMobileExpanded(
                            mobileExpanded === item.label ? null : item.label
                          )
                        }
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={cn(
                            "w-4 h-4 text-text/40 transition-transform duration-150",
                            mobileExpanded === item.label && "rotate-180"
                          )}
                        />
                      </button>
                      {mobileExpanded === item.label && (
                        <div className="pb-3 pl-2 space-y-0.5">
                          <Link
                            href={item.href}
                            className="block px-3 py-2 text-sm font-medium text-primary"
                            onClick={closeMobile}
                          >
                            View all
                          </Link>
                          {item.dropdown.map((sub) => (
                            <Link
                              key={sub.label}
                              href={sub.href}
                              className="block px-3 py-2 text-sm text-text/70 hover:text-primary"
                              onClick={closeMobile}
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className="block px-1 py-3.5 text-sm font-medium text-text hover:text-primary"
                      onClick={closeMobile}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
              <div className="pt-5 pb-[env(safe-area-inset-bottom)]">
                <Button href="/contact#site-visit" size="md" className="w-full">
                  Book Site Visit
                </Button>
              </div>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
