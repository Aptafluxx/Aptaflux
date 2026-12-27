"use client";

import Link from "next/link";
import { ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";
import { homeContent } from "@/content/home";
import { site } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { isRealSocialUrl } from "@/lib/social-links";

const solutions = [
  { label: "Conversion Engine", slug: "conversion-engine" },
  { label: "Business Automation System", slug: "business-automation" },
  { label: "Digital Operations Platform", slug: "digital-platforms" },
];

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
}

export function Footer() {
  const { footer } = homeContent;
  const socials = site.socials.filter(({ href }) => isRealSocialUrl(href));
  const companyLinks = site.navigation.filter(
    ({ href }) => href !== "/services" && href !== "/blog",
  );

  return (
    <footer
      className="site-footer border-t border-line bg-band font-body text-band-fg"
      data-theme="dark"
    >
      <div className="mx-auto w-full max-w-7xl px-6 pb-6 pt-12 lg:pt-14">
        <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5">
            <Link
              aria-label={site.brand}
              className="inline-flex"
              href="/"
            >
              <Logo />
            </Link>
            <p className="mt-4 text-[17px] leading-relaxed lg:whitespace-nowrap">
              {site.footerDescription}
            </p>
            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
              <a
                className="group inline-flex items-center gap-2 text-xl font-semibold text-band-fg/80 transition-colors hover:text-band-fg"
                href={`mailto:${site.email}`}
              >
                <span className="underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-brand">
                  {site.email}
                </span>
                <ArrowUpRight aria-hidden="true" size={20} />
              </a>
              <Link
                className="inline-flex h-12 items-center justify-center gap-3 rounded-full bg-band-button-bg px-6 text-[15px] font-semibold text-band-button-fg transition-colors hover:bg-brand-hover"
                href="/contact"
              >
                {site.callToAction}
                <ArrowRight aria-hidden="true" size={18} />
              </Link>
            </div>
            {socials.length > 0 ? (
              <div className="mt-6 flex items-center gap-3">
                {socials.map((social) => {
                  return (
                    <a
                      key={social.label}
                      aria-label={social.label}
                      className="group flex size-11 items-center justify-center rounded-full min-[1025px]:size-10"
                      href={social.href}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <span className="flex size-10 items-center justify-center rounded-full border border-band-fg/18 text-band-fg transition-[color,border-color,transform] motion-safe:group-hover:-translate-y-1 group-hover:border-brand group-hover:text-brand">
                        <SocialIcon label={social.label} />
                      </span>
                    </a>
                  );
                })}
              </div>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:col-start-8 lg:col-span-5 lg:grid-cols-2 lg:gap-x-16">
            <nav aria-label="Footer company">
              <h2 className="text-[13px] font-semibold text-band-fg/60">
                Company
              </h2>
              <ul className="mt-4 space-y-2.5">
                {companyLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      className="text-[15px] text-band-fg/78 transition-colors hover:text-band-fg hover:underline hover:decoration-brand hover:underline-offset-4"
                      href={item.href}
                    >
                      {item.href === "/" ? "Home" : item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    className="text-[15px] text-band-fg/78 transition-colors hover:text-band-fg hover:underline hover:decoration-brand hover:underline-offset-4"
                    href="/blog"
                  >
                    Blog
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-label="Footer solutions">
              <h2 className="text-[13px] font-semibold text-band-fg/60">
                Solutions
              </h2>
              <ul className="mt-4 space-y-2.5">
                {solutions.map((solution) => (
                  <li key={solution.slug}>
                    <Link
                      className="text-[15px] text-band-fg/78 transition-colors hover:text-band-fg hover:underline hover:decoration-brand hover:underline-offset-4"
                      href={`/services/${solution.slug}`}
                    >
                      {solution.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

          </div>
        </div>

        <div
          aria-hidden="true"
          className="mt-8 select-none overflow-hidden lg:mt-8"
        >
          <svg className="block h-auto w-full" viewBox="0 36 1000 179">
            <text
              className="font-body"
              fill="rgb(var(--band-fg) / 0.06)"
              fontSize="220"
              fontWeight="800"
              lengthAdjust="spacing"
              textLength="1000"
              x="0"
              y="200"
            >
              Aptaflux
            </text>
          </svg>
        </div>

        <div className="mt-8 border-t border-band-fg/14 pt-5 text-[15px] text-band-fg/78">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <p>© 2026 Aptaflux. All rights reserved.</p>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <nav aria-label={footer.legalNavigation}>
                <ul className="flex flex-wrap gap-x-5 gap-y-2">
                  {footer.legalLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        className="transition-colors hover:text-band-fg hover:underline hover:decoration-brand hover:underline-offset-4"
                        href={item.href}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <button
                aria-label="Back to top"
                className="flex size-10 shrink-0 items-center justify-center rounded-full border border-band-fg/18 text-band-fg transition-colors hover:border-brand hover:text-brand"
                onClick={scrollToTop}
                type="button"
              >
                <ArrowUp aria-hidden="true" size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
