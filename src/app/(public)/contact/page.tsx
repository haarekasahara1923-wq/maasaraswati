"use client";
import { useState, useEffect } from "react";
import styles from "./contact.module.css";
import { SCHOOL_CONFIG } from "@/lib/schoolConfig";

export default function ContactPage() {
  const [phone, setPhone] = useState(SCHOOL_CONFIG.contactNumbers.join(", "));
  const [whatsapp, setWhatsapp] = useState(SCHOOL_CONFIG.whatsappNumber);
  const [email, setEmail] = useState(SCHOOL_CONFIG.email);
  const [selectedBranchIdx, setSelectedBranchIdx] = useState(0);

  const [enquiry, setEnquiry] = useState({
    branch: SCHOOL_CONFIG.branches[0].address,
    name: "",
    phone: "",
    studentClass: "",
    message: "",
  });

  useEffect(() => {
    fetch("/api/contact")
      .then((r) => r.json())
      .then((data) => {
        if (data.success && data.info) {
          const info = data.info;
          if (info.phone) setPhone(info.phone);
          if (info.whatsapp) setWhatsapp(info.whatsapp);
          if (info.email) setEmail(info.email);
        }
      })
      .catch(() => {
        // keep default values if API fails
      });
  }, []);

  const activeBranch = SCHOOL_CONFIG.branches[selectedBranchIdx];

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello ${SCHOOL_CONFIG.brandName},
Contact Us Enquiry:

*Branch:* ${enquiry.branch}
*Name:* ${enquiry.name}
*Phone:* ${enquiry.phone}
*Class:* ${enquiry.studentClass || "N/A"}
*Message:* ${enquiry.message}

Please get in touch.`;

    window.open(
      `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  return (
    <div className={styles.container}>
      {/* Hero Banner */}
      <div className={styles.hero}>
        <h1 className={styles.title}>Contact Us</h1>
        <p className={styles.heroSub}>
          {SCHOOL_CONFIG.brandName} ({SCHOOL_CONFIG.classesFull}) — Reach out to either of our branches in Shivpuri (MP).
        </p>
      </div>

      <div className={styles.grid}>
        {/* Info Card */}
        <div className={styles.infoCard}>
          <h3>Get In Touch</h3>
          <p>
            Director: <strong>{SCHOOL_CONFIG.directorName}</strong>
            <br />
            Available Monday to Saturday, 8:00 AM – 4:00 PM.
          </p>

          <div className={styles.contactDetails}>
            <div className={styles.detailItem}>
              <span className={styles.icon}>📍</span>
              <div>
                <strong>Branch 1 (Est. 2012)</strong>
                <p>{SCHOOL_CONFIG.branches[0].address}</p>
                <small style={{ color: "#666" }}>
                  Principal: {SCHOOL_CONFIG.branches[0].principalName}
                </small>
              </div>
            </div>

            <div className={styles.detailItem}>
              <span className={styles.icon}>📍</span>
              <div>
                <strong>Branch 2 (Est. 2026)</strong>
                <p>{SCHOOL_CONFIG.branches[1].address}</p>
                <small style={{ color: "#666" }}>
                  Principal: {SCHOOL_CONFIG.branches[1].principalName}
                </small>
              </div>
            </div>

            <div className={styles.detailItem}>
              <span className={styles.icon}>📞</span>
              <div>
                <strong>Contact Numbers</strong>
                <p style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {SCHOOL_CONFIG.contactNumbers.map((num) => (
                    <a key={num} href={`tel:${num}`} style={{ fontWeight: 600 }}>
                      {num}
                    </a>
                  ))}
                </p>
                {phone &&
                  !SCHOOL_CONFIG.contactNumbers.every((n) => phone.includes(n)) && (
                    <small style={{ color: "#666" }}>Additional: {phone}</small>
                  )}
              </div>
            </div>

            <div className={styles.detailItem}>
              <span className={styles.icon}>💬</span>
              <div>
                <strong>WhatsApp Number</strong>
                <p>
                  <a
                    href={`https://wa.me/${whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#128C7E", fontWeight: 600 }}
                  >
                    +{whatsapp}
                  </a>
                </p>
              </div>
            </div>

            <div className={styles.detailItem}>
              <span className={styles.icon}>✉️</span>
              <div>
                <strong>Email</strong>
                <p>
                  <a href={`mailto:${email}`}>{email}</a>
                </p>
              </div>
            </div>
          </div>

          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.whatsappBtn}
          >
            📱 Chat on WhatsApp (+{whatsapp})
          </a>
        </div>

        {/* Contact Us Enquiry Form */}
        <div className={styles.infoCard}>
          <h3>Send an Enquiry</h3>
          <p>Select your preferred branch and send your enquiry directly.</p>

          <form onSubmit={handleEnquirySubmit} style={{ marginTop: "16px" }}>
            <div style={{ marginBottom: "14px" }}>
              <label style={{ display: "block", fontWeight: 600, marginBottom: "6px" }}>
                Select Branch *
              </label>
              <select
                required
                value={enquiry.branch}
                onChange={(e) => setEnquiry({ ...enquiry, branch: e.target.value })}
                style={{
                  width: "100%",
                  padding: "11px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  fontSize: "0.95rem",
                }}
              >
                {SCHOOL_CONFIG.branches.map((b) => (
                  <option key={b.id} value={b.address}>
                    {b.name} (Est. {b.establishedYear})
                  </option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: "14px" }}>
              <label style={{ display: "block", fontWeight: 600, marginBottom: "6px" }}>
                Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="Enter your name"
                value={enquiry.name}
                onChange={(e) => setEnquiry({ ...enquiry, name: e.target.value })}
                style={{
                  width: "100%",
                  padding: "11px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  fontSize: "0.95rem",
                  boxSizing: "border-box",
                }}
              />
            </div>

            <div style={{ marginBottom: "14px" }}>
              <label style={{ display: "block", fontWeight: 600, marginBottom: "6px" }}>
                Phone Number *
              </label>
              <input
                type="tel"
                required
                placeholder="e.g. 9977887277"
                value={enquiry.phone}
                onChange={(e) => setEnquiry({ ...enquiry, phone: e.target.value })}
                style={{
                  width: "100%",
                  padding: "11px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  fontSize: "0.95rem",
                  boxSizing: "border-box",
                }}
              />
            </div>

            <div style={{ marginBottom: "14px" }}>
              <label style={{ display: "block", fontWeight: 600, marginBottom: "6px" }}>
                Class / Standard (Nur. to 12th)
              </label>
              <input
                type="text"
                placeholder="e.g. Nursery, 5th, 10th, 12th"
                value={enquiry.studentClass}
                onChange={(e) =>
                  setEnquiry({ ...enquiry, studentClass: e.target.value })
                }
                style={{
                  width: "100%",
                  padding: "11px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  fontSize: "0.95rem",
                  boxSizing: "border-box",
                }}
              />
            </div>

            <div style={{ marginBottom: "18px" }}>
              <label style={{ display: "block", fontWeight: 600, marginBottom: "6px" }}>
                Message *
              </label>
              <textarea
                rows={3}
                required
                placeholder="Write your query here..."
                value={enquiry.message}
                onChange={(e) =>
                  setEnquiry({ ...enquiry, message: e.target.value })
                }
                style={{
                  width: "100%",
                  padding: "11px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  fontSize: "0.95rem",
                  resize: "vertical",
                  boxSizing: "border-box",
                }}
              />
            </div>

            <button
              type="submit"
              className={styles.whatsappBtn}
              style={{ width: "100%", border: "none", cursor: "pointer" }}
            >
              📩 Submit Enquiry via WhatsApp
            </button>
          </form>
        </div>
      </div>

      {/* Address-wise Branch Locations & Map */}
      <div style={{ maxWidth: "1200px", margin: "40px auto 0" }}>
        <div
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "20px",
          }}
        >
          {SCHOOL_CONFIG.branches.map((branch, idx) => (
            <button
              key={branch.id}
              onClick={() => setSelectedBranchIdx(idx)}
              style={{
                padding: "12px 22px",
                borderRadius: "999px",
                border: "2px solid #1a237e",
                background: selectedBranchIdx === idx ? "#1a237e" : "#ffffff",
                color: selectedBranchIdx === idx ? "#ffffff" : "#1a237e",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              📍 {branch.address} (Est. {branch.establishedYear})
            </button>
          ))}
        </div>

        <div className={styles.mapCard} style={{ padding: "16px", background: "#fff" }}>
          <div style={{ marginBottom: "10px", textAlign: "center" }}>
            <strong>{SCHOOL_CONFIG.brandName}</strong> — {activeBranch.address} (Est.{" "}
            {activeBranch.establishedYear})
          </div>
          <iframe
            key={activeBranch.id}
            src={activeBranch.mapEmbedUrl}
            width="100%"
            height="420"
            style={{ border: 0, borderRadius: "10px" }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
