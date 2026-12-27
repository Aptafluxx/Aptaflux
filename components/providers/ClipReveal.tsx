"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

// Clip reveal between pages: the old page moves up and the new one opens
// from a small box. Styles are under "Clip reveal" in app/globals.css.
export function ClipReveal() {
  const router = useRouter();
  const pathname = usePathname();
  const finish = useRef<(() => void) | null>(null);

  // The new route has rendered, so the browser can capture it.
  useEffect(() => {
    finish.current?.();
    finish.current = null;
  }, [pathname]);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !document.startViewTransition ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      const link = (event.target as Element).closest?.("a[href]");
      if (
        !(link instanceof HTMLAnchorElement) ||
        link.hasAttribute("download") ||
        (link.target && link.target !== "_self")
      ) {
        return;
      }

      const url = new URL(link.href);
      if (
        url.origin !== window.location.origin ||
        url.pathname === window.location.pathname ||
        /\.[a-z0-9]+$/i.test(url.pathname)
      ) {
        return;
      }

      // next/link skips its own navigation once the default is prevented.
      event.preventDefault();
      finish.current?.();
      document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            // Never leave the screen frozen if a page is slow to load.
            const timeout = window.setTimeout(resolve, 2000);
            finish.current = () => {
              window.clearTimeout(timeout);
              resolve();
            };
            router.push(url.pathname + url.search + url.hash);
          }),
      );
    }

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [router]);

  return null;
}
