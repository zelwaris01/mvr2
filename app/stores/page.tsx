import { StoreDirectory } from "@/app/_components/StoreDirectory";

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
    <div className="max-w-[1440px] mx-auto px-5 md:px-[34px] pt-10 md:pt-14 pb-16 md:pb-24 flex flex-col gap-6 md:gap-[26px] animate-fade-up">
      <StoreDirectory title="Le répertoire des maisons" />
    </div>
  );
}
