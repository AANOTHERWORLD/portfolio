"use client";

import { Suspense, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { readField, type Collection } from "@/lib/collections";

export type Views = Partial<Record<Collection, ReactNode>>;

function Selected({ views }: { views: Views }) {
  const params = useSearchParams();
  return views[readField(params.get("field"))] ?? views.All;
}

// Keep a crawlable, query-free fallback in the statically exported pages.
export default function CollectionSlot({ views }: { views: Views }) {
  return <Suspense fallback={views.All}><Selected views={views} /></Suspense>;
}
