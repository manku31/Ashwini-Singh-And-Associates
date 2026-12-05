"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import type { Review } from "@/lib/store";
import { ConfirmDialog } from "../../confirm-dialog";
import { deleteReview, saveReview } from "../../actions";

export type ReviewRow = Review & { created: string };

function Stars({ rating }: { rating: number }) {
  return (
    <span role="img" aria-label={`${rating} out of 5 stars`} className="whitespace-nowrap tracking-widest text-gold">
      {"★".repeat(rating)}
      <span className="text-navy/20">{"★".repeat(5 - rating)}</span>
    </span>
  );
}

export function ReviewsTable({ rows }: { rows: ReviewRow[] }) {
  // undefined = closed, null = new review, row = editing that row
  const [editing, setEditing] = useState<ReviewRow | null | undefined>(undefined);
  const [deleting, setDeleting] = useState<ReviewRow | null>(null);
  const [pending, start] = useTransition();
  const [perPage, setPerPage] = useState(10);
  const [page, setPage] = useState(1);

  const pages = Math.max(1, Math.ceil(rows.length / perPage));
  const current = Math.min(page, pages); // stays valid after deletes shrink the list
  const first = (current - 1) * perPage;
  const visible = rows.slice(first, first + perPage);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[28px] font-bold">Client reviews <span className="text-slate-body">({rows.length})</span></h1>
        <button type="button" onClick={() => setEditing(null)} className="btn btn-dark !h-10 cursor-pointer !px-5 !text-sm">
          + Add review
        </button>
      </div>
      <p className="mt-2 text-sm text-slate-body">These reviews appear in the “Client reviews” section of the homepage.</p>

      {rows.length === 0 ? (
        <p className="mt-6 rounded-xl border border-navy/10 bg-white p-8 text-center text-sm text-slate-body">No reviews yet. Click “Add review” to create one.</p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-xl border border-navy/10 bg-white">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="bg-sand text-xs tracking-[0.14em] text-slate-body">
              <tr>
                <th scope="col" className="w-12 px-4 py-3 font-semibold">#</th>
                <th scope="col" className="px-4 py-3 font-semibold">CLIENT</th>
                <th scope="col" className="px-4 py-3 font-semibold">RATING</th>
                <th scope="col" className="px-4 py-3 font-semibold">REVIEW</th>
                <th scope="col" className="px-4 py-3 font-semibold">ADDED ON</th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy/10">
              {visible.map((r, i) => (
                <tr key={r.id} className="align-top">
                  <td className="px-4 py-3.5 text-slate-body">{first + i + 1}</td>
                  <td className="px-4 py-3.5">
                    <span className="block font-semibold">{r.name}</span>
                    {r.meta && <span className="block text-xs text-slate-body">{r.meta}</span>}
                  </td>
                  <td className="px-4 py-3.5"><Stars rating={r.rating} /></td>
                  <td className="max-w-[380px] px-4 py-3.5"><p className="line-clamp-3 leading-snug" title={r.text}>{r.text}</p></td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-slate-body"><time dateTime={r.createdAt}>{r.created}</time></td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-right">
                    <button type="button" onClick={() => setEditing(r)} className="cursor-pointer font-semibold text-gold-ink underline">Edit</button>
                    <button type="button" onClick={() => setDeleting(r)} className="ml-4 cursor-pointer font-semibold text-red-700 underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {rows.length > 0 && (
        <Pagination
          page={current}
          pages={pages}
          perPage={perPage}
          total={rows.length}
          first={first}
          shown={visible.length}
          onPage={setPage}
          onPerPage={(n) => {
            setPerPage(n);
            setPage(Math.floor(first / n) + 1); // keep the top row in view
          }}
        />
      )}

      {editing !== undefined && <ReviewDialog key={editing?.id ?? "new"} row={editing} onClose={() => setEditing(undefined)} />}

      {deleting && (
        <ConfirmDialog
          message={`The review from ${deleting.name} will be permanently deleted and removed from the website.`}
          busy={pending}
          onCancel={() => setDeleting(null)}
          onConfirm={() =>
            start(async () => {
              await deleteReview(deleting.id);
              setDeleting(null);
            })
          }
        />
      )}
    </>
  );
}

const PER_PAGE = [5, 10, 20, 50];

/** Page numbers with ellipses: 1 … 4 5 6 … 12 */
function pageList(page: number, pages: number): (number | "…")[] {
  const keep = new Set([1, pages, page - 1, page, page + 1].filter((n) => n >= 1 && n <= pages));
  const out: (number | "…")[] = [];
  let prev = 0;
  for (const n of [...keep].sort((a, b) => a - b)) {
    if (n - prev === 2) out.push(n - 1);
    else if (n - prev > 2) out.push("…");
    out.push(n);
    prev = n;
  }
  return out;
}

function Pagination({
  page,
  pages,
  perPage,
  total,
  first,
  shown,
  onPage,
  onPerPage,
}: {
  page: number;
  pages: number;
  perPage: number;
  total: number;
  first: number;
  shown: number;
  onPage: (n: number) => void;
  onPerPage: (n: number) => void;
}) {
  const [jump, setJump] = useState("");
  const go = (e: React.FormEvent) => {
    e.preventDefault();
    const n = Math.round(Number(jump));
    if (n >= 1 && n <= pages) onPage(n);
    setJump("");
  };
  const btn = "flex h-9 min-w-9 items-center justify-center rounded-full border px-3 text-sm font-medium";
  const idle = `${btn} cursor-pointer border-navy/15 bg-white hover:border-gold disabled:cursor-default disabled:opacity-40 disabled:hover:border-navy/15`;

  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-sm">
      <div className="flex flex-wrap items-center gap-3 text-slate-body">
        <span>Showing {first + 1}–{first + shown} of {total}</span>
        <label className="flex items-center gap-2">
          Rows per page
          <select value={perPage} onChange={(e) => onPerPage(Number(e.target.value))} className="cursor-pointer rounded-full border border-navy/15 bg-white px-3 py-1.5 text-navy">
            {PER_PAGE.map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>
      </div>

      {pages > 1 && (
        <div className="flex flex-wrap items-center gap-3">
          <nav aria-label="Reviews pages" className="flex flex-wrap items-center gap-1.5">
            <button type="button" onClick={() => onPage(page - 1)} disabled={page === 1} className={idle}>‹ Prev</button>
            {pageList(page, pages).map((n, i) =>
              n === "…" ? (
                <span key={`gap${i}`} aria-hidden="true" className="px-1 text-slate-body">…</span>
              ) : (
                <button
                  key={n}
                  type="button"
                  onClick={() => onPage(n)}
                  aria-current={n === page ? "page" : undefined}
                  aria-label={`Page ${n}`}
                  className={n === page ? `${btn} border-navy bg-navy text-white` : idle}
                >
                  {n}
                </button>
              ),
            )}
            <button type="button" onClick={() => onPage(page + 1)} disabled={page === pages} className={idle}>Next ›</button>
          </nav>
          <form onSubmit={go} className="flex items-center gap-2 text-slate-body">
            <label htmlFor="review-jump">Go to page</label>
            <input
              id="review-jump"
              type="number"
              min={1}
              max={pages}
              value={jump}
              onChange={(e) => setJump(e.target.value)}
              placeholder={String(page)}
              className="h-9 w-16 rounded-full border border-navy/15 bg-white px-3 text-center text-navy"
            />
            <button type="submit" disabled={!jump} className={idle}>Go</button>
          </form>
        </div>
      )}
    </div>
  );
}

function ReviewDialog({ row, onClose }: { row: ReviewRow | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState(row?.name ?? "");
  const [meta, setMeta] = useState(row?.meta ?? "");
  const [text, setText] = useState(row?.text ?? "");
  const [rating, setRating] = useState(row?.rating ?? 5);
  const [hover, setHover] = useState(0);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    start(async () => {
      const res = await saveReview(row?.id ?? null, { name, meta, text, rating });
      if (res.error) setError(res.error);
      else onClose();
    });
  };

  const shown = hover || rating;

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="review-title"
      className="m-auto w-[min(560px,calc(100vw-32px))] rounded-2xl border border-navy/10 bg-white p-0 text-navy shadow-2xl backdrop:bg-navy/50"
    >
      <form onSubmit={submit}>
        <div className="flex items-center justify-between gap-4 border-b border-navy/10 px-6 py-5">
          <h2 id="review-title" className="text-xl font-bold">{row ? "Edit review" : "Add review"}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-navy/15 hover:bg-sand">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>

        <div className="flex flex-col gap-5 px-6 py-5">
          <fieldset>
            <legend className="text-xs font-semibold tracking-[0.14em] text-slate-body">RATING</legend>
            <div className="mt-2 flex items-center gap-1" onMouseLeave={() => setHover(0)}>
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n} onMouseEnter={() => setHover(n)} className="cursor-pointer text-3xl leading-none">
                  <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} className="peer sr-only" />
                  <span aria-hidden="true" className={`rounded peer-focus-visible:outline-2 peer-focus-visible:outline-gold ${n <= shown ? "text-gold" : "text-navy/20"}`}>★</span>
                  <span className="sr-only">{n} star{n > 1 ? "s" : ""}</span>
                </label>
              ))}
              <span className="ml-3 text-sm text-slate-body">{rating} / 5</span>
            </div>
          </fieldset>

          <div className="flex flex-col gap-2">
            <label htmlFor="review-name" className="text-xs font-semibold tracking-[0.14em] text-slate-body">CLIENT NAME</label>
            <input id="review-name" required autoFocus maxLength={120} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Rahul Verma" className="field !text-sm" />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="review-meta" className="text-xs font-semibold tracking-[0.14em] text-slate-body">ROLE / LOCATION <span className="font-normal normal-case tracking-normal">(optional)</span></label>
            <input id="review-meta" maxLength={160} value={meta} onChange={(e) => setMeta(e.target.value)} placeholder="e.g. Founder, D2C brand · Pune" className="field !text-sm" />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="review-text" className="text-xs font-semibold tracking-[0.14em] text-slate-body">REVIEW</label>
            <textarea id="review-text" required rows={5} maxLength={2000} value={text} onChange={(e) => setText(e.target.value)} placeholder="What the client said about working with you" className="field !h-auto !py-2.5 !text-sm" />
          </div>

          {error && <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>}
        </div>

        <div className="flex justify-end gap-3 border-t border-navy/10 px-6 py-4">
          <button type="button" onClick={onClose} className="btn btn-outline !h-10 cursor-pointer !px-5 !text-sm">Cancel</button>
          <button type="submit" disabled={pending} className="btn btn-dark !h-10 cursor-pointer !px-5 !text-sm disabled:opacity-50">
            {pending ? "Saving…" : row ? "Save changes" : "Add review"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
