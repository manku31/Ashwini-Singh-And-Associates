"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/** Review text clamped to a few lines; long ones get a "Show more" button that opens the full review. */
export function ReviewQuote({ quote, name, meta, rating }: { quote: string; name: string; meta: string; rating: number }) {
  const ref = useRef<HTMLQuoteElement>(null);
  const [clipped, setClipped] = useState(false);
  const [open, setOpen] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current!;
    const check = () => setClipped(el.scrollHeight > el.clientHeight + 1);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="flex flex-col items-start gap-2">
      <blockquote ref={ref} className="line-clamp-5 whitespace-pre-line text-[16px] leading-relaxed text-slate-body">“{quote}”</blockquote>
      {clipped && (
        <button type="button" onClick={() => setOpen(true)} className="cursor-pointer text-sm font-semibold text-gold-ink underline decoration-gold/40 underline-offset-4 hover:decoration-gold">
          Show more
        </button>
      )}
      {open && <FullReview quote={quote} name={name} meta={meta} rating={rating} onClose={() => setOpen(false)} />}
    </div>
  );
}

function FullReview({ quote, name, meta, rating, onClose }: { quote: string; name: string; meta: string; rating: number; onClose: () => void }) {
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
      aria-label={`Review by ${name}`}
      className="m-auto w-[min(560px,calc(100vw-32px))] rounded-2xl border border-navy/10 bg-white p-0 text-left text-navy shadow-2xl backdrop:bg-navy/50"
    >
      <div className="flex items-start justify-between gap-4 px-7 pt-7">
        <span role="img" aria-label={`${rating} out of 5 stars`} className="tracking-widest text-gold">
          {"★".repeat(rating)}
          <span className="text-navy/20">{"★".repeat(5 - rating)}</span>
        </span>
        <button type="button" autoFocus onClick={onClose} aria-label="Close" className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-navy/15 hover:bg-sand">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
      </div>
      <blockquote className="max-h-[60vh] overflow-y-auto whitespace-pre-line px-7 pt-4 text-[16px] leading-relaxed text-slate-body">“{quote}”</blockquote>
      <div className="mx-7 mb-7 mt-5 border-t border-navy/10 pt-4">
        <span className="block text-sm font-bold">{name}</span>
        {meta && <span className="block text-[13px] text-slate-body">{meta}</span>}
      </div>
    </dialog>,
    document.body,
  );
}
