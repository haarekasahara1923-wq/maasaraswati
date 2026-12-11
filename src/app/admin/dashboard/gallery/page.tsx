"use client";
import { useState, useEffect, useRef } from "react";
import { SCHOOL_CONFIG, getBranchLabel } from "@/lib/schoolConfig";

export default function AdminGallery() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [addType, setAddType] = useState<"photo" | "video" | "pdf">("photo");

  const [branchFilter, setBranchFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<"all" | "photo" | "video" | "pdf">("all");

  const [newItem, setNewItem] = useState({
    title: "",
    branch: SCHOOL_CONFIG.branches[0].id as string,
    category: "General",
    description: "",
  });

  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/gallery", { cache: "no-store" });
      const data = await res.json();
      if (data.success) {
        setItems(data.items);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const filteredItems = items.filter((item) => {
    const itemBranch = item.branch || "khaniyadhana";
    const matchBranch = branchFilter === "all" || itemBranch === branchFilter;
    const matchType = typeFilter === "all" || item.type === typeFilter;
    return matchBranch && matchType;
  });

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this item?")) return;
    setMsg("");
    try {
      const res = await fetch(`/api/gallery?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setMsg("Item deleted successfully! Public gallery updated.");
        fetchItems();
      } else {
        setMsg("Error: " + (data.error || "Delete failed"));
      }
    } catch {
      setMsg("Error deleting item");
    }
  };

  const toggleSelection = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedIds.length === filteredItems.length && filteredItems.length > 0) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredItems.map((item) => item.id));
    }
  };

  const handleDeleteSelected = async () => {
    if (selectedIds.length === 0) return;
    if (!confirm(`Are you sure you want to delete ${selectedIds.length} items?`))
      return;
    setMsg("");
    try {
      const res = await fetch(`/api/gallery?ids=${selectedIds.join(",")}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        setMsg(`${selectedIds.length} items deleted successfully! Public gallery updated.`);
        setSelectedIds([]);
        fetchItems();
      } else {
        setMsg("Error: " + (data.error || "Delete failed"));
      }
    } catch {
      setMsg("Error deleting items");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const oversized = files.find(
      (file) => file.size > SCHOOL_CONFIG.maxUploadSizeBytes
    );
    if (oversized) {
      alert(
        `One or more files exceed the maximum ${SCHOOL_CONFIG.maxUploadSizeMB}MB limit. Please select smaller files.`
      );
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setSelectedFiles(files);

    if (files.length === 1) {
      setNewItem((prev) => ({ ...prev, title: files[0].name.split(".")[0] }));
    } else {
      setNewItem((prev) => ({ ...prev, title: "" }));
    }
  };

  const handleSaveManual = async () => {
    if (selectedFiles.length === 0) {
      setMsg("Error: Media file(s) are required.");
      return;
    }

    if (selectedFiles.length === 1 && !newItem.title.trim()) {
      setMsg("Error: Title is required for single file upload.");
      return;
    }

    setSaving(true);
    setMsg(
      `Uploading ${selectedFiles.length} file(s) to Cloudinary (Max ${SCHOOL_CONFIG.maxUploadSizeMB}MB)...`
    );

    try {
      const sigRes = await fetch("/api/cloudinary-sign");
      const sigData = await sigRes.json();

      if (!sigRes.ok || !sigData.signature) {
        throw new Error(
          sigData.error ||
            "Failed to get upload signature. Backend not configured properly."
        );
      }

      for (let i = 0; i < selectedFiles.length; i++) {
        const file = selectedFiles[i];
        setMsg(`Uploading ${i + 1} of ${selectedFiles.length}: ${file.name}...`);

        const formData = new FormData();
        formData.append("file", file);
        formData.append("api_key", sigData.apiKey);
        formData.append("timestamp", sigData.timestamp);
        formData.append("signature", sigData.signature);

        const uploadRes = await fetch(
          `https://api.cloudinary.com/v1_1/${sigData.cloudName}/auto/upload`,
          {
            method: "POST",
            body: formData,
          }
        );

        const uploadData = await uploadRes.json();

        if (!uploadRes.ok) {
          throw new Error(
            uploadData.error?.message ||
              "Cloudinary upload failed for " + file.name
          );
        }

        setMsg(`Saving ${i + 1} of ${selectedFiles.length} to database...`);

        let itemTitle = newItem.title.trim();
        if (selectedFiles.length > 1 || !itemTitle) {
          itemTitle = file.name.split(".")[0];
        }

        const res = await fetch("/api/gallery", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: itemTitle,
            type: addType,
            branch: newItem.branch,
            cloudinaryUrl: uploadData.secure_url,
            cloudinaryPublicId: uploadData.public_id,
            thumbnailUrl: uploadData.thumbnail_url || uploadData.secure_url,
            category: newItem.category.trim() || "General",
            description: newItem.description.trim(),
          }),
        });
        const data = await res.json();
        if (!data.success) {
          throw new Error(
            data.error || "Failed to save media to DB for " + file.name
          );
        }
      }

      setMsg(
        `${selectedFiles.length} item(s) added successfully! Public gallery updated.`
      );
      setShowAddModal(false);
      setNewItem({
        title: "",
        branch:
          branchFilter !== "all"
            ? branchFilter
            : SCHOOL_CONFIG.branches[0].id,
        category: "General",
        description: "",
      });
      setSelectedFiles([]);
      if (fileInputRef.current) fileInputRef.current.value = "";
      fetchItems();
    } catch (err: any) {
      setMsg("Error: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  const openModalFor = (type: "photo" | "video" | "pdf") => {
    setAddType(type);
    setNewItem({
      title: "",
      branch:
        branchFilter !== "all" ? branchFilter : SCHOOL_CONFIG.branches[0].id,
      category: "General",
      description: "",
    });
    setSelectedFiles([]);
    setShowAddModal(true);
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div>
          <h1 style={{ fontSize: "2rem", color: "var(--secondary-color)", margin: 0 }}>
            Gallery Manager
          </h1>
          <p style={{ margin: "4px 0 0", color: "#666", fontSize: "0.9rem" }}>
            Branch-wise Albums (Images, Videos &amp; PDFs • Max {SCHOOL_CONFIG.maxUploadSizeMB}MB per file)
          </p>
        </div>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          {selectedIds.length > 0 && (
            <button
              onClick={handleDeleteSelected}
              style={{
                padding: "10px 18px",
                background: "#d32f2f",
                color: "#ffffff",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Delete Selected ({selectedIds.length})
            </button>
          )}
          <button
            onClick={() => openModalFor("photo")}
            style={{
              padding: "10px 18px",
              background: "#1a237e",
              color: "#ffffff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            + Add Images
          </button>
          <button
            onClick={() => openModalFor("video")}
            style={{
              padding: "10px 18px",
              background: "#c62828",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            + Add Videos
          </button>
          <button
            onClick={() => openModalFor("pdf")}
            style={{
              padding: "10px 18px",
              background: "#2e7d32",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            + Add PDFs
          </button>
        </div>
      </div>

      {/* Branch Album Filter */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "14px",
        }}
      >
        <button
          onClick={() => {
            setBranchFilter("all");
            setSelectedIds([]);
          }}
          style={{
            padding: "8px 16px",
            borderRadius: "999px",
            border: "1px solid #1a237e",
            background: branchFilter === "all" ? "#1a237e" : "#fff",
            color: branchFilter === "all" ? "#fff" : "#1a237e",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          All Branches ({items.length})
        </button>
        {SCHOOL_CONFIG.branches.map((b) => {
          const count = items.filter(
            (i) => (i.branch || "khaniyadhana") === b.id
          ).length;
          return (
            <button
              key={b.id}
              onClick={() => {
                setBranchFilter(b.id);
                setSelectedIds([]);
              }}
              style={{
                padding: "8px 16px",
                borderRadius: "999px",
                border: "1px solid #1a237e",
                background: branchFilter === b.id ? "#1a237e" : "#fff",
                color: branchFilter === b.id ? "#fff" : "#1a237e",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              📁 {b.address} ({count})
            </button>
          );
        })}
      </div>

      {/* Sub-album Type Filter */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          flexWrap: "wrap",
          marginBottom: "20px",
        }}
      >
        {(["all", "photo", "video", "pdf"] as const).map((t) => (
          <button
            key={t}
            onClick={() => {
              setTypeFilter(t);
              setSelectedIds([]);
            }}
            style={{
              padding: "6px 14px",
              borderRadius: "6px",
              border: "1px solid #cbd5e1",
              background: typeFilter === t ? "#334155" : "#f8fafc",
              color: typeFilter === t ? "#fff" : "#334155",
              fontWeight: 600,
              cursor: "pointer",
              fontSize: "0.85rem",
            }}
          >
            {t === "all"
              ? "All Types"
              : t === "photo"
              ? "🖼️ Images"
              : t === "video"
              ? "🎬 Videos"
              : "📄 PDFs"}
          </button>
        ))}
      </div>

      {msg && (
        <div
          style={{
            padding: "12px",
            borderRadius: "6px",
            marginBottom: "20px",
            background: msg.startsWith("Error")
              ? "#ffebee"
              : msg.includes("Uploading")
              ? "#fff3e0"
              : "#e8f5e9",
            color: msg.startsWith("Error")
              ? "#c62828"
              : msg.includes("Uploading")
              ? "#e65100"
              : "#2e7d32",
            fontWeight: msg.includes("Uploading") ? "bold" : "normal",
          }}
        >
          {msg}
        </div>
      )}

      {loading ? (
        <p>Loading gallery items...</p>
      ) : filteredItems.length === 0 ? (
        <div
          style={{
            padding: "40px",
            background: "white",
            borderRadius: "8px",
            textAlign: "center",
            color: "#888",
          }}
        >
          No media found in this album. Click &quot;+ Add Images&quot;, &quot;+ Add Videos&quot;, or &quot;+ Add PDFs&quot; above!
        </div>
      ) : (
        <>
          <div style={{ marginBottom: "15px" }}>
            <label
              style={{
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <input
                type="checkbox"
                checked={
                  filteredItems.length > 0 &&
                  selectedIds.length === filteredItems.length
                }
                onChange={handleSelectAll}
              />
              Select All ({filteredItems.length})
            </label>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
              gap: "20px",
            }}
          >
            {filteredItems.map((item) => (
              <div
                key={item.id}
                style={{
                  background: selectedIds.includes(item.id)
                    ? "#e3f2fd"
                    : "white",
                  borderRadius: "8px",
                  overflow: "hidden",
                  boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                  border: selectedIds.includes(item.id)
                    ? "2px solid #1a237e"
                    : "2px solid transparent",
                  position: "relative",
                }}
              >
                <input
                  type="checkbox"
                  checked={selectedIds.includes(item.id)}
                  onChange={() => toggleSelection(item.id)}
                  style={{
                    position: "absolute",
                    top: "10px",
                    left: "10px",
                    zIndex: 10,
                    width: "20px",
                    height: "20px",
                    cursor: "pointer",
                  }}
                />
                {item.type === "video" ? (
                  <video
                    src={item.cloudinaryUrl}
                    controls
                    style={{
                      width: "100%",
                      height: "150px",
                      objectFit: "cover",
                      background: "#000",
                    }}
                  />
                ) : item.type === "pdf" ? (
                  <a
                    href={item.cloudinaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      height: "150px",
                      background: "#fff5f5",
                      color: "#b91c1c",
                      textDecoration: "none",
                      fontWeight: 700,
                    }}
                  >
                    <span style={{ fontSize: "2.5rem" }}>📄</span>
                    <span style={{ fontSize: "0.85rem", marginTop: "6px" }}>
                      Open PDF ↗
                    </span>
                  </a>
                ) : (
                  <img
                    src={item.cloudinaryUrl}
                    alt={item.title}
                    style={{
                      width: "100%",
                      height: "150px",
                      objectFit: "cover",
                    }}
                  />
                )}
                <div style={{ padding: "15px" }}>
                  <h4
                    style={{
                      margin: "0 0 5px",
                      fontSize: "1rem",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {item.title}
                  </h4>
                  <p
                    style={{
                      margin: "0 0 4px",
                      color: "#1a237e",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                    }}
                  >
                    📍 {getBranchLabel(item.branch)}
                  </p>
                  <p
                    style={{
                      margin: "0 0 12px",
                      color: "#888",
                      fontSize: "0.8rem",
                      textTransform: "uppercase",
                    }}
                  >
                    {item.type} • {item.category}
                  </p>
                  <button
                    onClick={() => handleDelete(item.id)}
                    style={{
                      width: "100%",
                      padding: "8px",
                      background: "#ffebee",
                      color: "#c62828",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      fontWeight: "bold",
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Add Media Modal */}
      {showAddModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: "20px",
          }}
        >
          <div
            style={{
              background: "white",
              borderRadius: "12px",
              padding: "30px",
              width: "100%",
              maxWidth: "500px",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
          >
            <h2 style={{ marginTop: 0, color: "var(--secondary-color)" }}>
              Add{" "}
              {addType === "photo"
                ? "Images"
                : addType === "video"
                ? "Videos"
                : "PDFs"}
            </h2>

            <div style={{ marginBottom: "15px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "5px",
                  fontWeight: "500",
                }}
              >
                Select Branch Album *
              </label>
              <select
                value={newItem.branch}
                onChange={(e) =>
                  setNewItem({ ...newItem, branch: e.target.value })
                }
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ddd",
                  boxSizing: "border-box",
                }}
              >
                {SCHOOL_CONFIG.branches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: "15px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "5px",
                  fontWeight: "500",
                }}
              >
                Select File(s) from Device * (Max {SCHOOL_CONFIG.maxUploadSizeMB}MB)
              </label>
              <input
                type="file"
                multiple
                accept={
                  addType === "photo"
                    ? "image/*"
                    : addType === "video"
                    ? "video/*"
                    : ".pdf,application/pdf"
                }
                onChange={handleFileChange}
                ref={fileInputRef}
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ddd",
                  boxSizing: "border-box",
                }}
              />
              {selectedFiles.length > 0 && (
                <p style={{ margin: "5px 0 0", fontSize: "0.8rem", color: "green" }}>
                  {selectedFiles.length} file(s) selected. (
                  {(
                    selectedFiles.reduce((acc, f) => acc + f.size, 0) /
                    1024 /
                    1024
                  ).toFixed(2)}{" "}
                  MB total)
                </p>
              )}
            </div>

            <div style={{ marginBottom: "15px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "5px",
                  fontWeight: "500",
                }}
              >
                Title{" "}
                {selectedFiles.length > 1
                  ? "(Auto-generated from filenames)"
                  : "*"}
              </label>
              <input
                value={newItem.title}
                onChange={(e) =>
                  setNewItem({ ...newItem, title: e.target.value })
                }
                placeholder={
                  selectedFiles.length > 1
                    ? "Auto-generated from filenames..."
                    : "e.g. Annual Sports Day / Notice PDF"
                }
                disabled={selectedFiles.length > 1}
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ddd",
                  boxSizing: "border-box",
                  background: selectedFiles.length > 1 ? "#f5f5f5" : "white",
                }}
              />
            </div>

            <div style={{ marginBottom: "15px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "5px",
                  fontWeight: "500",
                }}
              >
                Category (applied to all)
              </label>
              <input
                value={newItem.category}
                onChange={(e) =>
                  setNewItem({ ...newItem, category: e.target.value })
                }
                placeholder="e.g. Sports, Events, Academics, Circulars"
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ddd",
                  boxSizing: "border-box",
                }}
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "5px",
                  fontWeight: "500",
                }}
              >
                Description (applied to all)
              </label>
              <textarea
                value={newItem.description}
                onChange={(e) =>
                  setNewItem({ ...newItem, description: e.target.value })
                }
                rows={3}
                placeholder="Brief description..."
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ddd",
                  boxSizing: "border-box",
                  resize: "vertical",
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                gap: "10px",
                justifyContent: "flex-end",
              }}
            >
              <button
                onClick={() => setShowAddModal(false)}
                style={{
                  padding: "10px 20px",
                  background: "#f5f5f5",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  color: "#333",
                  fontWeight: "bold",
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleSaveManual}
                disabled={saving}
                style={{
                  padding: "10px 20px",
                  background: "#1a237e",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  opacity: saving ? 0.7 : 1,
                  fontWeight: "bold",
                }}
              >
                {saving ? "Uploading..." : "Save Data"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
