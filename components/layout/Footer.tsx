import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

const footerLinks = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/about#leadership" },
    { label: "Careers", href: "/about#careers" },
    { label: "Contact", href: "/contact" },
  ],
  properties: [
    { label: "Available Properties", href: "/properties" },
    { label: "Ongoing Projects", href: "/#developments" },
    { label: "Completed Projects", href: "/#developments" },
    { label: "Future Developments", href: "/#developments" },
  ],
  services: [
    { label: "Property Development", href: "/services" },
    { label: "Property Sales", href: "/services" },
    { label: "Investment", href: "/services" },
    { label: "Payment Plans", href: "/payment-plan" },
  ],
  media: [
    { label: "News", href: "/media#news" },
    { label: "Project Updates", href: "/media#updates" },
    { label: "Gallery", href: "/media#gallery" },
    { label: "Videos", href: "/media#videos" },
  ],
};

const linkSections = Object.entries(footerLinks);

export function Footer() {
  return (
    <footer className="bg-white border-t border-border">
      <div className="section-container py-6 md:py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-3 lg:mb-4">
              <Logo href="/" size="sm" className="lg:hidden shrink-0" />
              <Logo href="/" size="md" className="hidden lg:inline-flex shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-text leading-tight">
                  BlueRose Limited
                </p>
                <p className="text-[11px] text-text-muted leading-snug mt-0.5 lg:hidden">
                  Property development · Ghana
                </p>
              </div>
            </div>

            <p className="hidden lg:block text-sm text-text-muted leading-relaxed mb-4">
              Building quality communities and creating property ownership
              opportunities for families and investors across Ghana.
            </p>

            <div className="text-[11px] sm:text-xs text-text-muted lg:hidden space-y-1">
              <p>
                <a href="tel:+233301234567" className="hover:text-primary">
                  +233 30 123 4567
                </a>
              </p>
              <p>
                <a href="mailto:info@bluerosegh.com" className="hover:text-primary break-all">
                  info@bluerosegh.com
                </a>
              </p>
            </div>

            <div className="hidden lg:block text-sm text-text-muted space-y-1.5">
              <p>Accra Office — East Legon, Accra, Ghana</p>
              <p>
                <a href="tel:+233301234567" className="hover:text-primary">
                  +233 30 123 4567
                </a>
              </p>
              <p>
                <a href="mailto:info@bluerosegh.com" className="hover:text-primary break-all">
                  info@bluerosegh.com
                </a>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:gap-x-6 lg:contents">
            {linkSections.map(([key, links]) => (
              <div key={key}>
                <h4 className="font-heading text-xs sm:text-sm font-semibold text-text capitalize mb-2 lg:mb-3 lg:text-base">
                  {key}
                </h4>
                <ul className="space-y-1 lg:space-y-2">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="block py-1.5 text-[11px] sm:text-xs lg:text-sm text-text-muted hover:text-primary active:text-primary active:bg-primary/5 rounded-md px-1 -mx-1 transition-colors leading-snug"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 md:mt-8 pt-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 text-center sm:text-left">
          <p className="text-[11px] sm:text-xs lg:text-sm text-text-muted">
            © {new Date().getFullYear()} BlueRose Limited. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-5 text-[11px] sm:text-xs lg:text-sm text-text-muted">
            <Link href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
