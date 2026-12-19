import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { resolveImage } from "@/lib/images";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProjectSlugs, getProject, getWorkOrder, getCollections, getAsset, getHeroAsset, getIndexAsset, getClaims } from "@/lib/content";
import CollectionSlot, { type Views } from "@/components/CollectionSlot";
import { fields, workPath } from "@/lib/collections";
import { covers } from "@/content/work-cards";
import { editorial } from "@/content/editorial";
import Picture from "@/components/Picture";
import DraftBadge from "@/components/DraftBadge";
import { STATUS_LABEL } from "@/components/WorkCard";

export const dynamicParams = false;
export function generateStaticParams() { return getAllProjectSlugs().map((slug) => ({ slug })); }
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const bundle = getProject((await params).slug);
  if (!bundle) return {};
  const { project } = bundle;
  const intro = editorial[project.id]?.intro ?? project.thesis;
  const description = intro.length > 165 ? `${intro.slice(0, 162).replace(/\s+\S*$/, "")}...` : intro;
  const hero = getAsset(bundle, editorial[project.id]?.openingImage) ?? getHeroAsset(bundle);
  const image = hero ? resolveImage(hero.file) : null;
  // Use an existing 1440px rendition for project previews without fetching the full original.
  const preview = image?.srcSet?.split(", ").find((entry) => entry.endsWith("1440w"))?.split(" ")[0] ?? image?.src;
  const metadata = pageMetadata(project.title, description, `/work/${project.slug}/`);
  if (preview) {
    metadata.openGraph = { ...metadata.openGraph, images: [{ url: preview, alt: hero!.alt }] };
    metadata.twitter = { ...metadata.twitter, images: [preview] };
  }
  return metadata;
}

export default async function ProjectPage({ params }: Props) {
  const bundle = getProject((await params).slug);
  if (!bundle) notFound();
  const { project, narrative } = bundle;
  const edit = editorial[project.id];
  if (!edit) throw new Error(`Missing editorial sequence: ${project.id}`);
  const hero = getAsset(bundle, edit.openingImage) ?? getHeroAsset(bundle);
  const status = edit.status ?? `${STATUS_LABEL[project.status]}${project.statusNote ? `. ${project.statusNote}` : ""}`;
  const collections = getCollections();
  const projects = new Map(getWorkOrder().map((b) => [b.project.slug, b]));
  const navigation: Views = {};
  const continuation: Views = {};
  const related: Views = {};
  for (const field of ["All", ...fields] as const) {
    const list = collections[field];
    const position = list.indexOf(project.slug);
    if (position === -1) continue;
    const next = projects.get(list[position + 1]);
    const cover = next && covers[next.project.slug];
    const nextAsset = next && (getAsset(next, cover?.[field]?.image ?? cover?.All?.image) ?? getIndexAsset(next));
    const back = workPath(field) + "#work-" + project.slug;
    const label = field === "All" ? "all work" : field;
    navigation[field] = <nav className="collection-nav" aria-label="Project collection">
      <Link href={back}>Back to {label} ({list.length})</Link>
      <span>{String(position + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}</span>
      {field !== "All" && <Link href="/work/">All work</Link>}
    </nav>;
    continuation[field] = <nav className="editorial-next" aria-label="More projects">
      {next && <Link href={workPath(field, next.project.slug)}>
        {nextAsset && <Picture asset={nextAsset} showCaption={false} sizes="(min-width: 800px) 30vw, 100vw" />}
        <span className="tag">{field === "All" ? "Next project" : "Next in " + field}</span>
        <h2 className="section__title">{next.project.title}</h2>
        <p>{editorial[next.project.id].opening ?? next.project.thesis}</p>
      </Link>}
      <Link href={back} className="text-link">Back to {label} ({list.length})</Link>
    </nav>;
    if (edit.related) {
      const target = edit.related.slug;
      related[field] = <Link href={workPath(list.includes(target) ? field : "All", target)} className="text-link">{edit.related.text}</Link>;
    }
  }
  const publication = narrative.featuredPublication;
  const claims = ["context", "leadership", "outcome", "credits"].flatMap((placement) => getClaims(bundle, placement as "context" | "leadership" | "outcome" | "credits"));
  const used = new Set([hero?.id]);
  for (const section of edit.chapters) for (const id of section.assets) {
    if (used.has(id)) throw new Error(`${project.id}: repeated curated image ${id}`);
    if (!bundle.assets.some((a) => a.id === id)) throw new Error(`${project.id}: missing curated image ${id}`);
    used.add(id);
  }
  return (
    <article className="wrap editorial-project">
      <CollectionSlot views={navigation} />
      <header className={`editorial-opening${edit.banner ? " editorial-opening--banner" : ""}`}>
        <div className="editorial-opening__text">
          <p className="tag editorial-meta"><span>{project.typeLabel}</span><span>{project.years}</span></p>
          {project.permission === "pending" && <DraftBadge note={project.permissionNote} />}
          <h1 className="project-hero__title">{project.title}</h1>
          <p className="project-hero__thesis">{edit.opening ?? edit.thesis}</p>
          {edit.opening && <p className="project-summary">{edit.intro}</p>}
          <dl className="project-opening__facts">
            <div><dt>Role</dt><dd>{project.role}</dd></div>
            <div><dt>Status</dt><dd>{status}</dd></div>
          </dl>
        </div>
        <div className="editorial-opening__media">{hero && <Picture asset={hero} priority sizes={edit.banner ? "100vw" : "(min-width: 900px) 52vw, 100vw"} />}</div>
      </header>
      {(!edit.opening || edit.chapters.length > 1) && <div id="brief" className="editorial-brief">
        {!edit.opening && <><h2 className="tag">The brief</h2><p className="lede">{edit.intro}</p></>}
        {edit.chapters.length > 1 && <nav className="chapter-nav" aria-label="Project chapters">
          {edit.chapters.map((chapter, i) => <a key={chapter.title} href={`#chapter-${i + 1}`}>{chapter.title}</a>)}
        </nav>}
      </div>}
      {edit.chapters.map((chapter, i) => (
        <section className="editorial-chapter" id={`chapter-${i + 1}`} aria-labelledby={`chapter-heading-${i + 1}`} key={chapter.title}>
          <div className="editorial-chapter__intro">
            <h2 id={`chapter-heading-${i + 1}`} className="section__title">{chapter.title}</h2>
            <div className="prose">{chapter.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
          <div className="editorial-gallery">
            {chapter.assets.map((id) => {
              const asset = getAsset(bundle, id);
              return asset ? <Picture key={id} asset={asset} sizes="(min-width: 800px) 50vw, 100vw" /> : null;
            })}
          </div>
        </section>
      ))}
      {edit.related && <p className="editorial-related"><CollectionSlot views={related} /></p>}
      <section className="editorial-contribution" aria-labelledby="contribution">
        <div>
          <h2 id="contribution" className="section__title">Contribution and outcome</h2>
          <div className="prose"><p>{narrative.involvement}</p>{edit.outcome ? <p>{edit.outcome}</p> : narrative.outcome.map((p) => <p key={p}>{p}</p>)}</div>
          {claims.length > 0 && <ul className="claims">{claims.map((claim) => <li key={claim.id}>{claim.wording}{claim.status === "awaiting" && <span className="draft-marker">Awaiting verification</span>}</li>)}</ul>}
          {publication && <p className="editorial-press"><span className="tag">Selected press</span><a href={publication.url} className="text-link">{publication.title}</a></p>}
        </div>
        <dl className="credits editorial-credits">
          {project.location && <div><dt>Location</dt><dd>{project.location}</dd></div>}
          <div><dt>Practice</dt><dd>{project.practice}</dd></div>
          {project.scope && <div><dt>Scope</dt><dd>{project.scope}</dd></div>}
          {project.team.length > 0 && <div><dt>Team</dt><dd>{project.team.join(", ")}</dd></div>}
          {project.collaborators.length > 0 && <div><dt>Collaborators</dt><dd>{project.collaborators.join("; ")}</dd></div>}
          {(narrative.photographyCredit || narrative.imageCredit) && <div><dt>Imagery</dt><dd>{[narrative.photographyCredit, narrative.imageCredit].filter(Boolean).join(" ")}</dd></div>}
        </dl>
      </section>
      <CollectionSlot views={continuation} />
    </article>
  );
}
