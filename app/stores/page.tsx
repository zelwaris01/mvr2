import { StoreDirectory } from "@/app/_components/StoreDirectory";
import { T } from "@/app/_lib/i18n";

/**
 * The directory.
 *
 * The filter, the grid and the empty state all live in StoreDirectory, which
 * the home page renders too — the two had drifted apart, with a working filter
 * here and a dead pill there. No `allHref` is passed: this *is* the full
 * directory, so "Tout voir" lifts the filter in place rather than linking to
 * a page the reader is already on.
 *
 * A server component again now that the state sits in the child, so the roster
 * no longer ships to the browser just to be filtered.
 */
export default function StoresPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-10 pt-16 md:pt-24 pb-24 md:pb-32 flex flex-col gap-10 md:gap-14 animate-fade-up">
      <StoreDirectory title={<T k="dir.fullTitle" />} />
    </div>
  );
}
