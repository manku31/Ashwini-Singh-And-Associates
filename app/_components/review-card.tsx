"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const tones = {
  navy: "bg-navy text-gold-light",
  gold: "bg-gold-deep text-white",
  sand: "bg-[#ede5d6] text-navy border border-gold/40",
} as const;
export type Tone = keyof typeof tones;

export type ReviewCardData = { name: string; meta: string; quote: string; rating: number; tone: Tone };

/** Initials avatar — a neutral stand-in until real client photos (with permission) are available. */
function Avatar({ name, tone, large }: { name: string; tone: Tone; large?: boolean }) {
  const initials = name.split(" ").map((w) => w[0]).slice(0, 2).join("");
  return (
    <span aria-hidden="true" className={`flex shrink-0 items-center justify-center rounded-full font-serif font-semibold ${tones[tone]} ${large ? "h-14 w-14 text-lg" : "h-11 w-11 text-base"}`}>
      {initials}
    </span>
  );
}

function Stars({ rating, large }: { rating: number; large?: boolean }) {
  return (
    <span role="img" aria-label={`${rating} out of 5 stars`} className={`tracking-widest text-gold ${large ? "text-xl" : ""}`}>
      {"★".repeat(rating)}
      <span className="text-navy/20">{"★".repeat(5 - rating)}</span>
    </span>
  );
}

/**
 * One review in the carousel. The text is clamped so every card is the same size;
 * clicking the card (or "Show more") opens the whole review, enlarged.
 */
export function ReviewCard({ review, sample }: { review: ReviewCardData; sample?: boolean }) {
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const [clipped, setClipped] = useState(false);
  const [open, setOpen] = useState(false);

  useLayoutEffect(() => {
    const el = quoteRef.current!;
    const check = () => setClipped(el.scrollHeight > el.clientHeight + 1);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <li
      // Clicks from the pop-up bubble here through the React portal; only real clicks on the card open it.
      onClick={(e) => e.currentTarget.contains(e.target as Node) && setOpen(true)}
      className="card flex w-[300px] shrink-0 flex-col gap-5 rounded-xl border border-navy/10 bg-white p-7 sm:w-[370px] sm:p-8"
    >
      <div className="flex items-center justify-between">
        <Stars rating={review.rating} />
        {sample && (
          <span className="rounded-full bg-sand px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-ink">Sample review</span>
        )}
      </div>
      <div className="flex flex-col items-start gap-2">
        <blockquote ref={quoteRef} className="line-clamp-5 whitespace-pre-line text-[16px] leading-relaxed text-slate-body">“{review.quote}”</blockquote>
        {clipped && (
          <button type="button" onClick={() => setOpen(true)} className="cursor-pointer text-sm font-semibold text-gold-ink underline decoration-gold/40 underline-offset-4 hover:decoration-gold">
            Show more
          </button>
        )}
      </div>
      <div className="mt-auto flex items-center gap-3 border-t border-navy/10 pt-5">
        <Avatar name={review.name} tone={review.tone} />
        <span className="flex flex-col gap-0.5">
          <cite className="text-sm font-bold not-italic">{review.name}</cite>
          <span className="text-[13px] text-slate-body">{review.meta}</span>
        </span>
      </div>
      {open && <FullReview review={review} onClose={() => setOpen(false)} />}
    </li>
  );
}

/** The whole review as an enlarged card in a modal pop-up. */
function FullReview({ review, onClose }: { review: ReviewCardData; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  return createPortal(
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label={`Review by ${review.name}`}
      className="review-pop m-auto open:flex max-h-[calc(100dvh-32px)] w-[min(680px,calc(100vw-32px))] flex-col rounded-2xl border border-navy/10 bg-white p-0 text-left text-navy shadow-2xl backdrop:bg-navy/60 backdrop:backdrop-blur-sm"
    >
      <div className="flex items-start justify-between gap-4 px-7 pt-7 sm:px-10 sm:pt-9">
        <Stars rating={review.rating} large />
        <button type="button" autoFocus onClick={onClose} aria-label="Close" className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-navy/15 hover:bg-sand">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
      </div>
      <blockquote className="min-h-0 overflow-y-auto whitespace-pre-line px-7 pt-5 text-[17px] leading-relaxed text-slate-body sm:px-10 sm:text-[18px]">
        “{review.quote}”
      </blockquote>
      <div className="mx-7 mb-7 mt-6 flex items-center gap-4 border-t border-navy/10 pt-5 sm:mx-10 sm:mb-9">
        <Avatar name={review.name} tone={review.tone} large />
        <span className="flex flex-col gap-0.5">
          <cite className="text-base font-bold not-italic">{review.name}</cite>
          {review.meta && <span className="text-sm text-slate-body">{review.meta}</span>}
        </span>
      </div>
    </dialog>,
    document.body,
  );
}
