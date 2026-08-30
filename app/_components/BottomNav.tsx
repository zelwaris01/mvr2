"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { scrollToHash } from "@/app/_lib/hash-scroll";
import { navActive, useVisibleSection, VISITS_HREF } from "@/app/_lib/nav";
import { useLocale } from "@/app/_lib/i18n";

const NAV_ITEMS = [
  { href: "/", key: "nav.home", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg> },
  { href: "/stores", key: "nav.shops", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 2L3 7v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7l-3-5z" /><line x1="3" y1="7" x2="21" y2="7" /></svg> },
  { href: VISITS_HREF, key: "nav.exploreShort", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 8.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-4l-3 3-3-3H5a2 2 0 0 1-2-2z" /><circle cx="8.5" cy="11.5" r="1.4" /><circle cx="15.5" cy="11.5" r="1.4" /></svg> },
];

export function BottomNav() {
  const pathname = usePathname();
  const { t } = useLocale();
  const section = useVisibleSection();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden safe-area-pb">
      <div className="bg-surface-1/95 backdrop-blur-xl border-t border-line">
        <div className="flex justify-around items-center py-2 px-1">
          {NAV_ITEMS.map((item) => {
            // The visits tab used to match only `/visite/...`, so on the home
            // page — where the link actually goes — it stayed dark and
            // "Accueil" kept the highlight all the way to the footer. Same
            // rule as the header now: the section on screen decides.
            const active = navActive(item.href, pathname, section);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={(e) => scrollToHash(e, item.href, pathname)}
                className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-colors ${
                  active ? "text-brass" : "text-ink-3 hover:text-ink-2"
                }`}
              >
                {item.icon}
                <span className="text-[11px] font-medium">{t(item.key)}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
