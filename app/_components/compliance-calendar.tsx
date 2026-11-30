"use client";

import { useEffect, useMemo, useState } from "react";
import { CALENDAR_FY, calendarMonths, categories, dueItems, type Category } from "@/lib/compliance-calendar";

const badge: Record<Category, string> = {
  GST: "bg-navy text-gold-light",
  "TDS/TCS": "bg-gold-deep text-white",
  "Income Tax": "bg-[#ede5d6] text-navy border border-gold/40",
  PF: "bg-emerald-100 text-emerald-900",
  ESIC: "bg-sky-100 text-sky-900",
  ROC: "bg-violet-100 text-violet-900",
  "Prof. Tax": "bg-rose-100 text-rose-900",
};

const fmt = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-IN", opts);

function icsEscape(s: string) {
  return s.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

export function ComplianceCalendar() {
  const [active, setActive] = useState<Category[]>([]);
  const [month, setMonth] = useState("all");
  const [today, setToday] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const d = new Date();
    const t = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only values; reading them during render would break hydration
    setToday(t);
    // Open on the current month when it falls inside the calendar year.
    const key = t.slice(0, 7);
    if (calendarMonths.some((m) => m.key === key)) setMonth(key);
  }, []);

  const filtered = useMemo(
    () =>
      dueItems.filter(
        (i) => (active.length === 0 || active.includes(i.category)) && (month === "all" || i.date.startsWith(month)),
      ),
    [active, month],
  );

  const grouped = useMemo(() => {
    const map = new Map<string, typeof filtered>();
    for (const i of filtered) map.set(i.date, [...(map.get(i.date) ?? []), i]);
    return [...map.entries()];
  }, [filtered]);

  const toggle = (c: Category) => setActive((a) => (a.includes(c) ? a.filter((x) => x !== c) : [...a, c]));

  function downloadIcs() {
    const stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Ashwini Singh & Associates//Compliance Calendar//EN", "CALSCALE:GREGORIAN"];
    filtered.forEach((i, n) => {
      const d = i.date.replace(/-/g, "");
      const end = new Date(i.date + "T00:00:00");
      end.setDate(end.getDate() + 1);
      const endStr = `${end.getFullYear()}${String(end.getMonth() + 1).padStart(2, "0")}${String(end.getDate()).padStart(2, "0")}`;
      lines.push(
        "BEGIN:VEVENT",
        `UID:${d}-${n}@ashwinisingh-compliance`,
        `DTSTAMP:${stamp}`,
        `DTSTART;VALUE=DATE:${d}`,
        `DTEND;VALUE=DATE:${endStr}`,
        `SUMMARY:${icsEscape(`[${i.category}] ${i.title}`)}`,
        ...(i.note ? [`DESCRIPTION:${icsEscape(i.note)}`] : []),
        "BEGIN:VALARM",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape(i.title)}`,
        "TRIGGER:-P3D",
        "END:VALARM",
        "END:VEVENT",
      );
    });
    lines.push("END:VCALENDAR");
    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `compliance-calendar-${CALENDAR_FY}.ics`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  async function copyWhatsApp() {
    const text =
      `*Compliance Calendar FY ${CALENDAR_FY}*\n` +
      grouped
        .map(([date, list]) => `\n*${fmt(date, { day: "numeric", month: "short", year: "numeric" })}*\n` + list.map((i) => `• [${i.category}] ${i.title}`).join("\n"))
        .join("\n") +
      "\n\n— Ashwini Singh & Associates";
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <section className="wrap py-12 sm:py-16 lg:py-20">
      <div className="no-print mb-8 flex flex-col gap-6 rounded-xl border border-navy/10 bg-white p-5 sm:p-7">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold-ink">Category</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setActive([])} aria-pressed={active.length === 0} className={chip(active.length === 0)}>All</button>
            {categories.map((c) => (
              <button key={c} type="button" onClick={() => toggle(c)} aria-pressed={active.includes(c)} className={chip(active.includes(c))}>{c}</button>
            ))}
          </div>
        </div>
        <div>
          <label htmlFor="cal-month" className="mb-3 block text-xs font-semibold uppercase tracking-[0.16em] text-gold-ink">Month</label>
          <select id="cal-month" value={month} onChange={(e) => setMonth(e.target.value)} className="field max-w-xs">
            <option value="all">Full year — FY {CALENDAR_FY}</option>
            {calendarMonths.map((m) => <option key={m.key} value={m.key}>{m.label}</option>)}
          </select>
        </div>
        <div className="flex flex-wrap gap-3 border-t border-navy/10 pt-5">
          <button type="button" onClick={downloadIcs} className="btn btn-dark">Add to calendar (.ics)</button>
          <button type="button" onClick={copyWhatsApp} className="btn btn-outline">{copied ? "Copied ✓" : "Copy for WhatsApp"}</button>
          <button type="button" onClick={() => window.print()} className="btn btn-outline">Print / Save PDF</button>
        </div>
      </div>

      <p className="mb-6 text-sm text-slate-body" aria-live="polite">{filtered.length} due {filtered.length === 1 ? "date" : "dates"} shown</p>

      {grouped.length === 0 ? (
        <p className="rounded-xl border border-navy/10 bg-white p-8 text-center text-slate-body">No due dates match these filters.</p>
      ) : (
        <ol className="flex flex-col gap-4">
          {grouped.map(([date, list]) => {
            const status = today ? (date < today ? "past" : date === today ? "today" : "upcoming") : "upcoming";
            return (
              <li key={date} className={`grid gap-4 rounded-xl border bg-white p-5 sm:grid-cols-[120px_1fr] sm:p-6 ${status === "today" ? "border-gold ring-2 ring-gold/40" : "border-navy/10"} ${status === "past" ? "opacity-60" : ""}`}>
                <div className="flex items-baseline gap-3 sm:flex-col sm:gap-0">
                  <span className="font-serif text-4xl font-bold leading-none">{fmt(date, { day: "numeric" })}</span>
                  <span className="text-sm font-semibold text-slate-body">{fmt(date, { month: "short", year: "numeric" })}</span>
                  <span className="text-xs text-slate-body">{fmt(date, { weekday: "long" })}</span>
                  {status === "today" && <span className="rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-navy">Today</span>}
                </div>
                <ul className="flex flex-col gap-3">
                  {list.map((i) => (
                    <li key={i.category + i.title} className="flex flex-col gap-1.5">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${badge[i.category]}`}>{i.category}</span>
                        <span className="text-[16px] font-semibold">{i.title}</span>
                      </div>
                      {i.note && <p className="text-[14px] leading-relaxed text-slate-body">{i.note}</p>}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      )}

      <aside className="mt-12 rounded-xl border border-gold/40 bg-sand p-6 text-[14px] leading-relaxed text-slate-body">
        <p className="mb-2 font-bold text-navy">Please note</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Dates are the statutory due dates as we understand them, including extensions notified at the time of writing. They are for general guidance — confirm against the latest notifications before relying on them.</li>
          <li>When a due date falls on a holiday, the portal or department may allow the next working day. Do not plan to file on the last day.</li>
          <li>ROC dates assume a private limited company with a 31 March year-end and the AGM held on 30 September. PF, ESIC and professional tax apply only if you are registered.</li>
          <li>From 1 April 2026 the Income-tax Act, 2025 applies; FY 2025-26 continues under the 1961 Act. Form numbers differ between the two.</li>
        </ul>
      </aside>
    </section>
  );
}

function chip(on: boolean) {
  return `rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${on ? "border-navy bg-navy text-gold-light" : "border-navy/20 bg-cream text-navy hover:border-navy"}`;
}
