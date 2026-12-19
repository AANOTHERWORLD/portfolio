import type { ReactNode } from "react";
import type { ProjectBundle } from "@/content/types";
import { getIndexAsset, getAsset } from "@/lib/content";
import { covers } from "@/content/work-cards";
import Picture from "./Picture";
import { STATUS_LABEL } from "./WorkCard";

// Resolve each asset once on the server, behind the existing publication gates.
export function tileData(bundle: ProjectBundle) {
  const { project } = bundle;
  const variants = covers[project.slug] ?? {};
  const baseImage = getIndexAsset(bundle);
  const ids = new Set([baseImage?.id, ...Object.values(variants).flatMap((v) => [v.image, v.preview])]);
  const images: Record<string, ReactNode> = {};
  for (const id of ids) {
    if (!id) continue;
    const asset = getAsset(bundle, id);
    if (!asset) continue;
    images[id] = <Picture asset={asset} showCaption={false} fit="cover"
      sizes="(min-width: 1001px) 43vw, (min-width: 720px) 50vw, 100vw" />;
  }
  return {
    slug: project.slug, title: project.title, role: project.role.replace(/, Rapt Studio$/, ""),
    status: project.status === "completed" ? null : STATUS_LABEL[project.status],
    line: project.thesis, baseImage: baseImage?.id, images, variants,
  };
}

export type Entry = ReturnType<typeof tileData>;
