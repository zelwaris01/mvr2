"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/app/_lib/cart";
import { formatPrice } from "@/app/_lib/products-demo";

/**
 * The basket, as a panel over the page.
 *
 * Mounted once in the layout and hidden until asked for, so any card anywhere
 * can add to it without each page carrying its own copy. There is no
 * checkout — the footer states that plainly rather than offering a button that
 * would do nothing, because a dead "Payer" is a worse lie than an honest note.
 */
export function CartDrawer() {
  const { lines, count, total, setQty, remove, clear, open, setOpen } =
    useCart();

  return (
    <>
      {/* Scrim. Fades rather than appearing, and is inert when closed so it
          cannot swallow clicks on the page behind it. */}
      <div
        onClick={() => setOpen(false)}
        aria-hidden
        className={`fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-opacity duration-[320ms] ease-[cubic-bezier(.16,1,.3,1)] ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      <aside
        aria-label="Panier"
        aria-hidden={!open}
        className={`fixed right-0 top-0 z-[61] h-full w-full sm:w-[420px] flex flex-col bg-bg border-l border-line transition-transform duration-[320ms] ease-[cubic-bezier(.16,1,.3,1)] ease-[cubic-bezier(.22,.61,.36,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* ── Head ── */}
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-line flex-shrink-0">
          <div className="flex flex-col gap-1.5">
            <span className="eyebrow">Panier</span>
            <span className="font-display text-[24px] leading-none text-ink">
              {count} article{count === 1 ? "" : "s"}
            </span>
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label="Fermer le panier"
            className="w-9 h-9 rounded-full bg-surface-2 border border-line grid place-items-center text-ink-3 hover:text-brass hover:border-brass-line transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* ── Lines ── */}
        {lines.length === 0 ? (
          <div className="flex-1 grid place-items-center px-8 text-center">
            <div className="flex flex-col gap-4 items-center">
              <p className="font-display text-[24px] leading-tight text-ink-2">
                Votre panier est vide
              </p>
              <Link
                href="/stores"
                onClick={() => setOpen(false)}
                className="btn btn-ghost"
              >
                Parcourir les boutiques
              </Link>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3.5">
            {lines.map((line) => (
              <div key={line.id} className="flex gap-3.5">
                <div className="plate relative w-[62px] h-[78px] rounded-lg overflow-hidden border border-line flex-shrink-0">
                  {line.image ? (
                    <Image
                      src={line.image}
                      alt={line.name}
                      fill
                      className="object-cover"
                      sizes="62px"
                    />
                  ) : (
                    <div className="absolute inset-0 grid place-items-center bg-surface-2">
                      <span className="font-display text-[21px] text-brass leading-none">
                        {line.storeName.charAt(0)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                  <span className="font-display text-[17px] leading-none text-ink truncate">
                    {line.name}
                  </span>
                  <span className="text-[13px] uppercase tracking-[0.1em] text-ink-3 leading-none truncate">
                    {line.storeName}
                  </span>

                  <div className="flex items-center justify-between gap-2 mt-auto">
                    {/* Quantity. Minus at 1 removes the line, which is what a
                        shopper means by it. */}
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setQty(line.id, line.qty - 1)}
                        aria-label={`Retirer un ${line.name}`}
                        className="w-6 h-6 rounded-md border border-line text-ink-2 hover:text-brass hover:border-brass-line transition-colors leading-none"
                      >
                        −
                      </button>
                      <span className="text-[17px] text-ink tabular-nums w-4 text-center">
                        {line.qty}
                      </span>
                      <button
                        onClick={() => setQty(line.id, line.qty + 1)}
                        aria-label={`Ajouter un ${line.name}`}
                        className="w-6 h-6 rounded-md border border-line text-ink-2 hover:text-brass hover:border-brass-line transition-colors leading-none"
                      >
                        +
                      </button>
                    </div>

                    <span className="text-[17px] font-semibold text-brass tabular-nums">
                      {formatPrice(line.price * line.qty)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => remove(line.id)}
                  aria-label={`Supprimer ${line.name}`}
                  className="text-ink-3 hover:text-clay transition-colors self-start"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}

        {/* ── Foot ── */}
        {lines.length > 0 && (
          <div className="border-t border-line px-5 py-4 flex flex-col gap-3.5 flex-shrink-0">
            <div className="flex items-baseline justify-between">
              <span className="text-[13px] uppercase tracking-[0.14em] text-ink-3">
                Total
              </span>
              <span className="font-display text-[32px] leading-none text-ink tabular-nums">
                {formatPrice(total)}
              </span>
            </div>

            <p className="text-[13px] leading-[1.5] text-ink-3">
              Panier de démonstration : les articles et les prix sont des
              exemples, et aucune commande n&apos;est transmise.
            </p>

            <div className="flex gap-2">
              <button onClick={clear} className="btn btn-ghost flex-1">
                Vider le panier
              </button>
              {/* Inert on purpose. No checkout exists, and the note above says
                  so — this is the shape of the action, not the action. */}
              <button type="button" className="btn btn-brass flex-1">
                Achetez
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
