"use client";
import { useState, useEffect, useCallback } from "react";
import styles from "./GalleryGrid.module.css";
import { SCHOOL_CONFIG, getBranchLabel } from "@/lib/schoolConfig";

export type MediaItem = {
  id: number;
  title: string;
  type: "photo" | "video" | "pdf";
  branch: string;
  url: string;
  thumbnailUrl?: string;
  category: string;
};

type Props = {
  items: MediaItem[];
};

export default function GalleryGrid({ items: initialItems }: Props) {
  const [items, setItems] = useState<MediaItem[]>(initialItems);
  const [selectedBranch, setSelectedBranch] = useState<string>(
    SCHOOL_CONFIG.branches[0].id
  );
  const [subAlbum, setSubAlbum] = useState<"all" | "photo" | "video" | "pdf">("all");
  const [activeItem, setActiveItem] = useState<MediaItem | null>(null);

  const refreshGallery = useCallback(async () => {
    try {
      const res = await fetch("/api/gallery", { cache: "no-store" });
      const data = await res.json();
      if (data.success && Array.isArray(data.items)) {
        const mapped: MediaItem[] = data.items.map((item: any) => ({
          id: item.id,
          title: item.title,
          type: (item.type || "photo") as "photo" | "video" | "pdf",
          branch: item.branch || "khaniyadhana",
          url: item.cloudinaryUrl,
          thumbnailUrl: item.thumbnailUrl ?? undefined,
          category: item.category ?? "General",
        }));
        setItems(mapped);
      }
    } catch {
      // ignore transient network errors
    }
  }, []);

  useEffect(() => {
    setItems(initialItems);
  }, [initialItems]);

  useEffect(() => {
    const interval = setInterval(refreshGallery, 8000);
    const onFocus = () => refreshGallery();
    window.addEventListener("focus", onFocus);
    return () => {
      clearInterval(interval);
      window.removeEventListener("focus", onFocus);
    };
  }, [refreshGallery]);

  const branchItems = items.filter(
    (item) => (item.branch || "khaniyadhana") === selectedBranch
  );

  const filteredItems = branchItems.filter(
    (item) => subAlbum === "all" || item.type === subAlbum
  );

  const counts = {
    all: branchItems.length,
    photo: branchItems.filter((i) => i.type === "photo").length,
    video: branchItems.filter((i) => i.type === "video").length,
    pdf: branchItems.filter((i) => i.type === "pdf").length,
  };

  return (
    <div className={styles.galleryContainer}>
      {/* Branch Albums */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "16px",
          marginBottom: "28px",
        }}
      >
        {SCHOOL_CONFIG.branches.map((branch, idx) => {
          const isSelected = selectedBranch === branch.id;
          const branchCount = items.filter(
            (i) => (i.branch || "khaniyadhana") === branch.id
          ).length;
          return (
            <button
              key={branch.id}
              onClick={() => {
                setSelectedBranch(branch.id);
                setSubAlbum("all");
              }}
              style={{
                textAlign: "left",
                padding: "18px 20px",
                borderRadius: "14px",
                border: isSelected ? "2px solid #1a237e" : "1.5px solid #e2e8f0",
                background: isSelected
                  ? "linear-gradient(135deg, #1a237e, #283593)"
                  : "#ffffff",
                color: isSelected ? "#ffffff" : "#1c1c1c",
                cursor: "pointer",
                boxShadow: isSelected
                  ? "0 8px 24px rgba(26, 35, 126, 0.22)"
                  : "0 2px 8px rgba(0,0,0,0.04)",
                transition: "all 0.2s ease",
              }}
            >
              <div
                style={{
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  opacity: isSelected ? 0.9 : 0.7,
                  marginBottom: "4px",
                }}
              >
                📁 BRANCH {idx + 1} ALBUM • EST. {branch.establishedYear}
              </div>
              <div style={{ fontSize: "1.08rem", fontWeight: 700, marginBottom: "4px" }}>
                {branch.address}
              </div>
              <div style={{ fontSize: "0.85rem", opacity: 0.85 }}>
                {branchCount} item{branchCount === 1 ? "" : "s"} (Images, Videos &amp; PDFs)
              </div>
            </button>
          );
        })}
      </div>

      {/* Sub-Albums (Image / Video / PDF) */}
      <div className={styles.filterTabs}>
        <button
          className={`${styles.filterBtn} ${subAlbum === "all" ? styles.active : ""}`}
          onClick={() => setSubAlbum("all")}
        >
          All ({counts.all})
        </button>
        <button
          className={`${styles.filterBtn} ${subAlbum === "photo" ? styles.active : ""}`}
          onClick={() => setSubAlbum("photo")}
        >
          🖼️ Images ({counts.photo})
        </button>
        <button
          className={`${styles.filterBtn} ${subAlbum === "video" ? styles.active : ""}`}
          onClick={() => setSubAlbum("video")}
        >
          🎬 Videos ({counts.video})
        </button>
        <button
          className={`${styles.filterBtn} ${subAlbum === "pdf" ? styles.active : ""}`}
          onClick={() => setSubAlbum("pdf")}
        >
          📄 PDFs ({counts.pdf})
        </button>
      </div>

      {filteredItems.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "50px 20px",
            background: "#fff",
            borderRadius: "12px",
            color: "#666",
            boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
          }}
        >
          No {subAlbum === "all" ? "media" : subAlbum.toUpperCase()} uploaded yet for{" "}
          <strong>{getBranchLabel(selectedBranch)}</strong>.
        </div>
      ) : (
        <div className={styles.grid}>
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className={styles.gridItem}
              onClick={() => setActiveItem(item)}
            >
              {item.type === "video" ? (
                <video
                  src={item.thumbnailUrl || item.url}
                  className={styles.itemImage}
                  muted
                  playsInline
                  preload="metadata"
                />
              ) : item.type === "pdf" ? (
                <div
                  className={styles.itemImage}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "linear-gradient(135deg, #fff5f5, #fee2e2)",
                    color: "#b91c1c",
                    padding: "20px",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: "3rem", marginBottom: "8px" }}>📄</div>
                  <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>PDF Document</div>
                  <div style={{ fontSize: "0.75rem", marginTop: "4px", color: "#7f1d1d" }}>
                    Click to View / Download
                  </div>
                </div>
              ) : (
                <img
                  src={item.thumbnailUrl || item.url}
                  alt={item.title}
                  className={styles.itemImage}
                  loading="lazy"
                />
              )}
              {item.type === "video" && <div className={styles.playIcon}>▶️</div>}
              <div className={styles.overlay}>
                <div className={styles.itemTitle}>{item.title}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeItem && (
        <div className={styles.lightbox} onClick={() => setActiveItem(null)}>
          <button
            className={styles.lightboxClose}
            onClick={() => setActiveItem(null)}
          >
            &times;
          </button>

          <div
            className={styles.lightboxContent}
            onClick={(e) => e.stopPropagation()}
          >
            {activeItem.type === "photo" ? (
              <img
                src={activeItem.url}
                alt={activeItem.title}
                style={{ maxWidth: "100%", maxHeight: "90vh" }}
              />
            ) : activeItem.type === "video" ? (
              <video
                src={activeItem.url}
                controls
                autoPlay
                style={{ maxWidth: "100%", maxHeight: "90vh" }}
              />
            ) : (
              <div
                style={{
                  background: "#fff",
                  padding: "20px",
                  borderRadius: "12px",
                  width: "min(90vw, 850px)",
                  height: "80vh",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <strong style={{ color: "#1c1c1c" }}>{activeItem.title}</strong>
                  <a
                    href={activeItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      padding: "8px 16px",
                      background: "#1a237e",
                      color: "#fff",
                      borderRadius: "6px",
                      textDecoration: "none",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                    }}
                  >
                    Open / Download PDF ↗
                  </a>
                </div>
                <iframe
                  src={activeItem.url}
                  style={{ flex: 1, width: "100%", border: "1px solid #ddd", borderRadius: "8px" }}
                  title={activeItem.title}
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
