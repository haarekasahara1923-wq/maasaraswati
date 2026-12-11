import styles from "./gallery.module.css";
import GalleryGrid, { MediaItem } from "@/components/GalleryGrid";
import { db } from "@/db";
import { galleryItems } from "@/db/schema";
import { desc } from "drizzle-orm";
import { SCHOOL_CONFIG } from "@/lib/schoolConfig";

export const revalidate = 0; // always fresh from DB
export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  let items: any[] = [];
  let errorMsg = "";
  try {
    items = await db
      .select()
      .from(galleryItems)
      .orderBy(desc(galleryItems.createdAt));
  } catch (err: any) {
    errorMsg = err.message || String(err);
  }

  const mappedItems: MediaItem[] = items.map((item) => ({
    id: item.id,
    title: item.title,
    type: (item.type || "photo") as "photo" | "video" | "pdf",
    branch: item.branch || "khaniyadhana",
    url: item.cloudinaryUrl,
    thumbnailUrl: item.thumbnailUrl ?? undefined,
    category: item.category ?? "General",
  }));

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>School Gallery</h1>
        <p className={styles.subtitle}>
          Branch-wise Albums (Images, Videos &amp; PDFs) at {SCHOOL_CONFIG.brandName}
        </p>
      </div>

      {errorMsg ? (
        <div className={styles.gridWrap}>
          <div className={styles.emptyState} style={{ color: "red" }}>
            <p>Database Error: {errorMsg}</p>
          </div>
        </div>
      ) : (
        <div className={styles.gridWrap}>
          <GalleryGrid items={mappedItems} />
        </div>
      )}
    </div>
  );
}
