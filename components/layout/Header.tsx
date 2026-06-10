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
    const onScroll = () => setScrolled(window.scrollY > 6);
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
                  className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-text/80 hover:text-primary rounded-md transition-colors duration-150"
                >
                  {item.label}
                  {item.dropdown && (
                    <ChevronDown
                      className={cn(
                        "w-3.5 h-3.5 opacity-50 transition-transform duration-200",
                        openDropdown === item.label && "rotate-180"
                      )}
                    />
                  )}
                </Link>
                {item.dropdown && openDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-1.5 w-52 bg-white rounded-lg border border-border py-1.5 z-50 shadow-card">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        className="block px-4 py-2 text-sm text-text/75 hover:text-primary hover:bg-background transition-colors duration-150"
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

          <div className="flex items-center gap-1.5 xl:hidden">
            <Button
              href="/contact#site-visit"
              size="sm"
              className="hidden sm:inline-flex text-xs px-3 min-h-[40px]"
            >
              Book Visit
            </Button>
            <button
              type="button"
              className={cn(
                "p-2.5 rounded-lg min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors duration-150",
                mobileOpen
                  ? "bg-primary/10 text-primary"
                  : "text-text hover:bg-primary/5 active:bg-primary/10"
              )}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 top-16 bg-text/25 z-40 xl:hidden transition-opacity"
            onClick={closeMobile}
            aria-hidden="true"
          />
          <div
            className={cn(
              "fixed inset-x-0 top-16 bottom-0 z-50 xl:hidden overflow-y-auto overscroll-contain",
              "bg-white border-t border-border shadow-card"
            )}
          >
            <nav className="section-container py-3 pb-6">
              {navItems.map((item) => (
                <div key={item.label} className="border-b border-border/70 last:border-0">
                  {item.dropdown ? (
                    <>
                      <button
                        type="button"
                        className={cn(
                          "flex w-full items-center justify-between mobile-nav-link",
                          mobileExpanded === item.label && "text-primary bg-primary/5"
                        )}
                        onClick={() =>
                          setMobileExpanded(
                            mobileExpanded === item.label ? null : item.label
                          )
                        }
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={cn(
                            "w-4 h-4 text-text/40 transition-transform duration-200",
                            mobileExpanded === item.label && "rotate-180 text-primary"
                          )}
                        />
                      </button>
                      <div
                        className={cn(
                          "grid transition-[grid-template-rows] duration-200 ease-out",
                          mobileExpanded === item.label
                            ? "grid-rows-[1fr]"
                            : "grid-rows-[0fr]"
                        )}
                      >
                        <div className="overflow-hidden">
                          <div className="pb-2 pl-1 space-y-0.5">
                            <Link
                              href={item.href}
                              className="mobile-nav-sublink font-medium text-primary"
                              onClick={closeMobile}
                            >
                              View all
                            </Link>
                            {item.dropdown.map((sub) => (
                              <Link
                                key={sub.label}
                                href={sub.href}
                                className="mobile-nav-sublink"
                                onClick={closeMobile}
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className="mobile-nav-link"
                      onClick={closeMobile}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
              <div className="pt-4 pb-[env(safe-area-inset-bottom)]">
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
