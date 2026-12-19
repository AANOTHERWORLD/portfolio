import { pageMetadata } from "@/lib/seo";
import { getCollections, getWorkOrder } from "@/lib/content";
import { tileData } from "@/components/WorkTile";
import WorkBrowser from "@/components/WorkBrowser";

export const metadata = pageMetadata("Work", "Selected work across experiential, brand, spatial and hospitality design.", "/work/");
export default function WorkPage() {
  const entries = Object.fromEntries(getWorkOrder().map((bundle) => [bundle.project.slug, tileData(bundle)]));
  return <div className="wrap work-browser"><WorkBrowser entries={entries} orders={getCollections()} /></div>;
}
