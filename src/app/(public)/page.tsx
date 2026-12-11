"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import styles from "./page.module.css";
import LeadForm from "@/components/LeadForm";
import { SCHOOL_CONFIG } from "@/lib/schoolConfig";

function useCountUp(target: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) setStarted(true);
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [started, target, duration]);

  return { count, ref };
}

export default function Home() {
  const [isLeadFormOpen, setIsLeadFormOpen] = useState(false);
  const [heroUrl, setHeroUrl] = useState<string>("");
  const years = useCountUp(14);
  const students = useCountUp(1200);
  const teachers = useCountUp(50);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        if (data.success) {
          const h = data.settings.find((s: any) => s.key === "hero_image_url");
          if (h && h.value) setHeroUrl(h.value);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <>
      {/* ===== HERO ===== */}
      <section
        className={styles.hero}
        style={
          heroUrl
            ? { backgroundImage: `url(${heroUrl})`, backgroundColor: "var(--primary)" }
            : {}
        }
      >
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <div className={`${styles.heroBadge} animate-fade-in`}>
            🏆 &nbsp; {SCHOOL_CONFIG.classesFull} — Shivpuri, Madhya Pradesh
          </div>
          <h1
            className={`${styles.heroSchoolName} animate-fade-in-2`}
            style={{
              display: "inline-flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <span
              style={{
                whiteSpace: "nowrap",
                fontSize: "clamp(2.4rem, 7vw, 5.2rem)",
                lineHeight: 1.08,
              }}
            >
              Maa Saraswati
            </span>
            <span
              style={{
                whiteSpace: "nowrap",
                fontSize: "clamp(1.6rem, 4.6vw, 3.45rem)",
                letterSpacing: "0.22em",
                paddingLeft: "0.22em",
                fontWeight: 600,
                marginTop: "8px",
                lineHeight: 1.1,
              }}
            >
              Gyan Mandir
            </span>
          </h1>
          <p className={`${styles.heroTagline} animate-fade-in-2`}>
            ✦ Empowering Minds &nbsp;·&nbsp; Shaping Futures &nbsp;·&nbsp; Building Leaders ✦
          </p>
          <p className={`${styles.heroSubtitle} animate-fade-in-3`}>
            Nurturing excellence from {SCHOOL_CONFIG.classes} across our two branches in{" "}
            <strong>Khaniyadhana, Shivpuri (MP)</strong> (Est. 2012) &amp;{" "}
            <strong>Redi Chauraha, Shivpuri (MP)</strong> (Est. 2026).
          </p>
          <div className={`${styles.ctaGroup} animate-fade-in-3`}>
            <button
              className="btn-primary"
              onClick={() => setIsLeadFormOpen(true)}
            >
              ✨ Admissions Open
            </button>
            <Link href="/about" className="btn-secondary">
              Explore Our School →
            </Link>
          </div>
        </div>
        <div className={styles.heroScrollIndicator}>
          <div className={styles.scrollDot} />
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className={styles.statsBar}>
        <div className={styles.statItem} ref={years.ref}>
          <div className={styles.statNumber}>{years.count}+</div>
          <div className={styles.statLabel}>Years of Excellence (Est. 2012)</div>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.statItem} ref={students.ref}>
          <div className={styles.statNumber}>{students.count}+</div>
          <div className={styles.statLabel}>Happy Students</div>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.statItem} ref={teachers.ref}>
          <div className={styles.statNumber}>{teachers.count}+</div>
          <div className={styles.statLabel}>Expert Teachers</div>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.statItem}>
          <div className={styles.statNumber}>Nur–12th</div>
          <div className={styles.statLabel}>2 Branches in Shivpuri</div>
        </div>
      </section>

      {/* ===== OUR BRANCHES ===== */}
      <section
        style={{
          padding: "70px 20px",
          background: "#fffdf9",
          borderBottom: "1px solid #f0e8dc",
        }}
      >
        <div style={{ maxWidth: "1150px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <span className="section-label">Our Campuses</span>
            <h2 className="section-title-display">
              {SCHOOL_CONFIG.brandName} —{" "}
              <span className="gradient-text">Two Branches</span>
            </h2>
            <p style={{ color: "#666", maxWidth: "680px", margin: "10px auto 0" }}>
              Director: <strong>{SCHOOL_CONFIG.directorName}</strong> &nbsp;|&nbsp; Classes:{" "}
              <strong>{SCHOOL_CONFIG.classesFull}</strong>
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "24px",
            }}
          >
            {SCHOOL_CONFIG.branches.map((branch, idx) => (
              <div
                key={branch.id}
                className="card-hover"
                style={{
                  background: "#ffffff",
                  borderRadius: "16px",
                  padding: "28px",
                  boxShadow: "0 6px 24px rgba(0,0,0,0.06)",
                  borderTop: "4px solid #1a237e",
                }}
              >
                <div
                  style={{
                    display: "inline-block",
                    padding: "4px 12px",
                    borderRadius: "999px",
                    background: "#eef2ff",
                    color: "#1a237e",
                    fontWeight: 700,
                    fontSize: "0.8rem",
                    marginBottom: "12px",
                  }}
                >
                  Branch {idx + 1} • Est. {branch.establishedYear}
                </div>
                <h3 style={{ margin: "0 0 8px", fontSize: "1.35rem", color: "#1c1c1c" }}>
                  {SCHOOL_CONFIG.brandName}
                </h3>
                <p style={{ margin: "0 0 10px", color: "#444", fontWeight: 600 }}>
                  📍 {branch.address}
                </p>
                <p style={{ margin: "0 0 6px", color: "#555", fontSize: "0.95rem" }}>
                  🎓 <strong>Standards:</strong> {branch.classes}
                </p>
                <p style={{ margin: "0 0 16px", color: "#555", fontSize: "0.95rem" }}>
                  👩‍🏫 <strong>Principal:</strong> {branch.principalName}
                </p>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <Link href="/contact" className="btn-outline" style={{ fontSize: "0.9rem", padding: "8px 16px" }}>
                    View Location →
                  </Link>
                  <button
                    onClick={() => setIsLeadFormOpen(true)}
                    className="btn-primary"
                    style={{ fontSize: "0.9rem", padding: "8px 16px" }}
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section className={styles.aboutSection}>
        <div className={`${styles.aboutText} animate-slide-left`}>
          <span className="section-label">Our Story</span>
          <h2 className={`section-title-display ${styles.aboutHeading}`}>
            A Legacy of <span className="gradient-text">Excellence</span> in Education
          </h2>
          <p className={styles.aboutPara}>
            At {SCHOOL_CONFIG.brandName}, we believe every child is a unique gift. With a holistic approach — blending academic rigor, cultural values, and modern innovation, we nurture every student from {SCHOOL_CONFIG.classes} to reach their full potential.
          </p>
          <p className={styles.aboutPara}>
            Under the leadership of Director <strong>{SCHOOL_CONFIG.directorName}</strong>, our dedicated faculty across both Shivpuri branches ensures that every student steps out as a confident, compassionate, and responsible citizen.
          </p>
          <div className={styles.aboutActions}>
            <Link href="/about" className="btn-outline">
              Read Our Story →
            </Link>
          </div>
        </div>
        <div className={`${styles.aboutImageWrap} animate-slide-right`}>
          <img
            src="/images/about_kids.jpg"
            alt={`School Activities & Events at ${SCHOOL_CONFIG.brandName}`}
            className={styles.aboutImg}
          />
          <div className={styles.aboutImageBadge}>
            <span className={styles.badgeIcon}>🎓</span>
            <div>
              <div className={styles.badgeNum}>2012</div>
              <div className={styles.badgeText}>Serving Since</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES / WHY US ===== */}
      <section className={styles.featuresSection}>
        <div className={styles.featuresSectionHeader}>
          <span className="section-label">Why Choose Us</span>
          <h2 className="section-title-display">
            What Makes Us <span className="gradient-text">Special</span>
          </h2>
        </div>
        <div className={styles.featuresGrid}>
          {[
            {
              image: "/images/feature_kids_play.jpg",
              title: "Play & Learn",
              desc: "Strong foundational learning from Nursery onwards to challenge and inspire every student.",
            },
            {
              image: "/images/feature_kids_study.jpg",
              title: "Creative Activities",
              desc: "Rich co-curricular programs — dance, music, art, drama — celebrating India's diverse heritage.",
            },
            {
              image: "/images/about_kids.jpg",
              title: "Fun & Games",
              desc: "Dedicated sports activities encouraging physical health, teamwork, and sportsmanship.",
            },
            {
              image: "/images/feature_kids_study.jpg",
              title: "Interactive Learning",
              desc: "Well-equipped science and computer labs giving hands-on learning experiences up to Class 12th.",
            },
            {
              image: "/images/feature_kids_play.jpg",
              title: "Holistic Development",
              desc: "We nurture character, confidence, discipline, and compassion alongside academic excellence.",
            },
            {
              image: "/images/hero_kids.jpg",
              title: "Parent Partnership",
              desc: "We keep parents closely involved through regular PTMs, updates, and open communication.",
            },
          ].map((f) => (
            <div key={f.title} className={`${styles.featureCard} card-hover`}>
              <img src={f.image} alt={f.title} className={styles.featureImage} />
              <div className={styles.featureContent}>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureDesc}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section
        className={styles.ctaBanner}
        style={
          heroUrl
            ? { backgroundImage: `url(${heroUrl})`, backgroundColor: "var(--primary)" }
            : {}
        }
      >
        <div className={styles.ctaBannerContent}>
          <h2 className={styles.ctaBannerTitle}>Admissions are Now Open!</h2>
          <p className={styles.ctaBannerSub}>
            {SCHOOL_CONFIG.classesFull} at Khaniyadhana &amp; Redi Chauraha, Shivpuri (MP).
          </p>
          <button
            className={styles.ctaBannerBtn}
            onClick={() => setIsLeadFormOpen(true)}
          >
            Apply for Admission →
          </button>
        </div>
      </section>

      <LeadForm
        isOpen={isLeadFormOpen}
        onClose={() => setIsLeadFormOpen(false)}
        whatsappNumber={SCHOOL_CONFIG.whatsappNumber}
      />
    </>
  );
}
