import styles from "./about.module.css";
import { db } from "@/db";
import { aboutContent, siteSettings } from "@/db/schema";
import { SCHOOL_CONFIG } from "@/lib/schoolConfig";

export const revalidate = 0;
export const dynamic = "force-dynamic";

export default async function AboutPage() {
  let items: any[] = [];
  let settings: any[] = [];
  try {
    const [i, s] = await Promise.all([
      db.select().from(aboutContent),
      db.select().from(siteSettings),
    ]);
    items = i;
    settings = s;
  } catch {
    // fallback to defaults
  }

  const settingsMap: Record<string, string> = {};
  settings.forEach((s) => {
    if (s.value) settingsMap[s.key] = s.value;
  });

  const director = items.find((i) => i.role === "director");
  const principals = items.filter((i) => i.role === "principal");

  const branch1Principal =
    principals.find((p) => p.branch === "khaniyadhana") ||
    principals.find((p) => !p.branch || p.branch !== "redi-chauraha");

  const branch2Principal = principals.find(
    (p) => p.branch === "redi-chauraha"
  );

  const aboutText =
    settingsMap["about_school_text"] ||
    `${SCHOOL_CONFIG.brandName} (${SCHOOL_CONFIG.classesFull}) is committed to nurturing young minds with strong academic foundations, discipline, and moral values across our two branches in Shivpuri (MP).`;
  const visionText =
    settingsMap["vision_text"] ||
    "To be a premier educational institution recognized for academic excellence and the holistic development of students from Nursery to 12th standard.";
  const missionText =
    settingsMap["mission_text"] ||
    "To provide high-quality education that empowers students to become responsible, confident, and compassionate citizens.";

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>About {SCHOOL_CONFIG.brandName}</h1>
        <p
          className={styles.subtitle}
          style={{ whiteSpace: "pre-wrap", maxWidth: "820px", margin: "0 auto" }}
        >
          {aboutText}
        </p>
      </div>

      {/* Branches Overview */}
      <section
        style={{
          maxWidth: "1100px",
          margin: "0 auto 48px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
        }}
      >
        {SCHOOL_CONFIG.branches.map((branch, index) => (
          <div
            key={branch.id}
            style={{
              background: "#fff",
              borderRadius: "12px",
              padding: "22px",
              boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
              borderLeft: "4px solid #1a237e",
            }}
          >
            <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "#1a237e", marginBottom: "6px" }}>
              BRANCH {index + 1} • EST. {branch.establishedYear}
            </div>
            <h3 style={{ margin: "0 0 6px", color: "#1c1c1c" }}>{SCHOOL_CONFIG.brandName}</h3>
            <p style={{ margin: "0 0 4px", color: "#444" }}>📍 {branch.address}</p>
            <p style={{ margin: "0 0 4px", color: "#555" }}>🎓 Classes: {branch.classes}</p>
            <p style={{ margin: 0, color: "#555" }}>👩‍🏫 Principal: {branch.principalName}</p>
          </div>
        ))}
      </section>

      <section className={styles.contentSection}>
        {/* Director Card */}
        <div className={styles.messageCard}>
          <div className={styles.imagePlaceholder}>
            {director?.photoUrl ? (
              <img
                src={director.photoUrl}
                alt={director.name || SCHOOL_CONFIG.directorName}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
            ) : (
              <span>Director Photo</span>
            )}
          </div>
          <div className={styles.textContent}>
            <h2 className={styles.roleTitle}>Director&apos;s Message</h2>
            <h3 className={styles.name}>
              {director?.name || SCHOOL_CONFIG.directorName}
            </h3>
            <p style={{ color: "#777", marginBottom: "10px", fontStyle: "italic" }}>
              {director?.designation || SCHOOL_CONFIG.directorDesignation}
            </p>
            <p className={styles.message}>
              {director?.message ||
                `Welcome to ${SCHOOL_CONFIG.brandName}. Our mission is to provide quality education from Nursery to 12th standard with strong values and discipline across both our Shivpuri branches.`}
            </p>
          </div>
        </div>

        {/* Branch 1 Principal Card */}
        <div className={`${styles.messageCard} ${styles.reverseCard}`}>
          <div className={styles.imagePlaceholder}>
            {branch1Principal?.photoUrl ? (
              <img
                src={branch1Principal.photoUrl}
                alt={branch1Principal.name || SCHOOL_CONFIG.branches[0].principalName}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
            ) : (
              <span>Principal Photo (Khaniyadhana)</span>
            )}
          </div>
          <div className={styles.textContent}>
            <h2 className={styles.roleTitle}>
              Principal&apos;s Message — Khaniyadhana Branch (Est. 2012)
            </h2>
            <h3 className={styles.name}>
              {branch1Principal?.name || SCHOOL_CONFIG.branches[0].principalName}
            </h3>
            <p style={{ color: "#777", marginBottom: "10px", fontStyle: "italic" }}>
              {branch1Principal?.designation ||
                SCHOOL_CONFIG.branches[0].principalDesignation}
            </p>
            <p className={styles.message}>
              {branch1Principal?.message ||
                "At our Khaniyadhana, Shivpuri (MP) campus, we focus on nurturing curiosity, academic excellence, and character building in every student."}
            </p>
          </div>
        </div>

        {/* Branch 2 Principal Card (with Image Placeholder & Message Box) */}
        <div className={styles.messageCard}>
          <div className={styles.imagePlaceholder}>
            {branch2Principal?.photoUrl ? (
              <img
                src={branch2Principal.photoUrl}
                alt={branch2Principal.name || SCHOOL_CONFIG.branches[1].principalName}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
            ) : (
              <span>Principal Photo Placeholder (Redi Chauraha)</span>
            )}
          </div>
          <div className={styles.textContent}>
            <h2 className={styles.roleTitle}>
              Principal&apos;s Message — Redi Chauraha Branch (Est. 2026)
            </h2>
            <h3 className={styles.name}>
              {branch2Principal?.name || SCHOOL_CONFIG.branches[1].principalName}
            </h3>
            <p style={{ color: "#777", marginBottom: "10px", fontStyle: "italic" }}>
              {branch2Principal?.designation ||
                SCHOOL_CONFIG.branches[1].principalDesignation}
            </p>
            <div
              style={{
                background: "#f8f9fa",
                borderLeft: "3px solid #1a237e",
                padding: "14px 16px",
                borderRadius: "6px",
              }}
            >
              <p className={styles.message} style={{ margin: 0 }}>
                {branch2Principal?.message ||
                  "Welcome to our Redi Chauraha, Shivpuri (MP) branch. We are dedicated to delivering modern, value-based education from Nursery to 12th standard. (Principal message can be updated from Admin Panel.)"}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.missionVision}>
        <div className={styles.mvCard}>
          <h3>Our Vision</h3>
          <p style={{ whiteSpace: "pre-wrap" }}>{visionText}</p>
        </div>
        <div className={styles.mvCard}>
          <h3>Our Mission</h3>
          <p style={{ whiteSpace: "pre-wrap" }}>{missionText}</p>
        </div>
      </section>
    </div>
  );
}
