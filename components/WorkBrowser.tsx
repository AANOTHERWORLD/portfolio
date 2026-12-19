"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { fields, readField, workPath, type Collection, type Orders } from "@/lib/collections";
import { withBasePath } from "@/lib/basePath";
import type { Entry } from "./WorkTile";

type Props = { orders: Orders; entries: Record<string, Entry> };

function remember(slug: string, field: Collection) {
  // Scope position to this visit, so a forwarded URL starts at the first project.
  window.history.replaceState({ ...window.history.state, workReturn: { slug, field, y: window.scrollY } }, "");
}

function Card({ entry, field }: { entry: Entry; field: Collection }) {
  const { slug, title, role, status, images, variants } = entry;
  const cover = { ...variants.All, ...variants[field] };
  const primary = images[cover.image ?? ""] ?? images[entry.baseImage ?? ""];
  const preview = images[cover.preview ?? ""];
  return (
    <li className="work-entry">
      <Link id={"work-" + slug} href={workPath(field, slug)} prefetch={false}
        onNavigate={() => remember(slug, field)} aria-labelledby={"title-" + slug}>
        <div className={"work-entry__media" + (cover.image === "april-jean-02" ? " work-entry__logo" : "")}>
          {primary}
          {preview && <div className="work-entry__preview" aria-hidden="true">{preview}</div>}
        </div>
        <h2 id={"title-" + slug}>{title}</h2>
        <p className="work-entry__role">{role}{status && " · " + status}</p>
        <p>{cover.line ?? entry.line}</p>
      </Link>
    </li>
  );
}

function CopyLink({ field }: { field: Collection }) {
  const [state, setState] = useState<"idle" | "copied" | "manual">("idle");
  useEffect(() => {
    if (state !== "copied") return;
    const timer = window.setTimeout(() => setState("idle"), 2500);
    return () => window.clearTimeout(timer);
  }, [state]);
  const url = () => new URL(withBasePath(workPath(field)), window.location.origin).href;
  async function copy() {
    try {
      await navigator.clipboard.writeText(url());
      setState("copied");
    } catch { setState("manual"); }
  }
  return <div className="copy-work">
    <button type="button" onClick={copy} aria-live="polite">
      {state === "copied" ? "Link copied" : <>Copy <span>collection </span>link</>}
    </button>
    {state === "manual" && <input readOnly aria-label="Collection link. Select and copy" value={url()}
      autoFocus onFocus={(e) => e.currentTarget.select()} onKeyDown={(e) => { if (e.key === "Escape") setState("idle"); }} />}
  </div>;
}

function Results({ entries, orders, field }: Props & { field: Collection }) {
  const slugs = orders[field];
  useEffect(() => {
    const saved = window.history.state?.workReturn;
    const fromHash = window.location.hash.match(/^#work-([a-z0-9-]+)$/)?.[1];
    const slug = saved?.field === field ? saved.slug : fromHash;
    if (!slug || !slugs.includes(slug)) return;
    const frame = requestAnimationFrame(() => {
      const card = document.getElementById("work-" + slug);
      if (!card) return;
      if (saved?.field === field && typeof saved.y === "number") window.scrollTo({ top: saved.y, behavior: "instant" });
      const rect = card.getBoundingClientRect();
      if ((fromHash && saved?.field !== field) || rect.bottom < 86 || rect.top >= window.innerHeight) card.scrollIntoView({ behavior: "instant", block: "start" });
      card.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [field, slugs]);
  return <>
    <header className="work-heading">
      <h1>Work</h1>
      <p role="status" aria-live="polite" aria-atomic="true">
        {slugs.length} {slugs.length === 1 ? "project" : "projects"}
        <span className="visually-hidden">{field === "All" ? " across all disciplines" : " in " + field}</span>
      </p>
      <CopyLink field={field} key={field} />
    </header>
    <nav className="work-filters" aria-label="Filter work by discipline">
      {(["All", ...fields] as const).map((name) => <Link key={name}
        href={workPath(name)} scroll={false} prefetch={false} aria-current={field === name ? "page" : undefined}>
        {name}<sup>{orders[name].length}</sup>
      </Link>)}
    </nav>
    <ol className="work-results" aria-label={field + " projects"}>
      {slugs.map((slug) => <Card key={slug} entry={entries[slug]} field={field} />)}
    </ol>
  </>;
}

function Filtered(props: Props) {
  const params = useSearchParams();
  return <Results {...props} field={readField(params.get("field"))} />;
}

export default function WorkBrowser(props: Props) {
  return <Suspense fallback={<Results {...props} field="All" />}><Filtered {...props} /></Suspense>;
}
