import Link from "next/link";
import styles from "./Footer.module.css";
import { SCHOOL_CONFIG } from "@/lib/schoolConfig";

interface FooterProps {
  schoolName?: string;
  tagline?: string;
  address?: string;
  phone?: string;
  whatsapp?: string;
  email?: string;
  logoUrl?: string;
}

export default function Footer({
  schoolName = SCHOOL_CONFIG.brandName,
  tagline = SCHOOL_CONFIG.tagline,
  phone = SCHOOL_CONFIG.contactNumbers.join(", "),
  whatsapp = SCHOOL_CONFIG.whatsappNumber,
  email = SCHOOL_CONFIG.email,
  logoUrl,
}: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerSection}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              marginBottom: "15px",
            }}
          >
            {logoUrl ? (
              <img
                src={logoUrl}
                alt={`${schoolName} Logo`}
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "2px solid #FFD700",
                  flexShrink: 0,
                }}
              />
            ) : (
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #FFFF00, #FF0033)",
                  color: "#000",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                  fontSize: "1rem",
                  border: "2px solid #FFD700",
                  flexShrink: 0,
                }}
              >
                MSGM
              </div>
            )}
            <div style={{ lineHeight: 1.25 }}>
              <div style={{ fontWeight: 800, fontSize: "1.15rem", color: "#FFD700" }}>
                {schoolName}
              </div>
              <div style={{ fontSize: "0.78rem", color: "#ddd" }}>
                {SCHOOL_CONFIG.classes} • Shivpuri (MP)
              </div>
            </div>
          </div>
          <p className={styles.footerText}>{tagline}</p>
          <p className={styles.footerText} style={{ marginTop: "8px" }}>
            🎓 Classes: {SCHOOL_CONFIG.classesFull}
          </p>
        </div>

        <div className={styles.footerSection}>
          <h3 className={styles.footerTitle}>Quick Links</h3>
          <ul className={styles.footerLinks}>
            <li>
              <Link href="/about" className={styles.footerLink}>
                About Us
              </Link>
            </li>
            <li>
              <Link href="/gallery" className={styles.footerLink}>
                Gallery
              </Link>
            </li>
            <li>
              <Link href="/contact" className={styles.footerLink}>
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/admin/login" className={styles.footerLink}>
                Admin Login
              </Link>
            </li>
          </ul>
        </div>

        <div className={styles.footerSection}>
          <h3 className={styles.footerTitle}>Branches &amp; Contact</h3>
          <p className={styles.footerText} style={{ lineHeight: 1.7 }}>
            📍 <strong>Branch 1:</strong> Khaniyadhana, Shivpuri (MP) (Est. 2012)
            <br />
            📍 <strong>Branch 2:</strong> Redi Chauraha, Shivpuri (MP) (Est. 2026)
            <br />
            📞 {phone}
            <br />
            💬 WhatsApp:{" "}
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#25D366", fontWeight: 600, textDecoration: "underline" }}
            >
              +{whatsapp}
            </a>
            <br />
            ✉️{" "}
            <a href={`mailto:${email}`} style={{ color: "inherit", textDecoration: "underline" }}>
              {email}
            </a>
          </p>
        </div>
      </div>

      <div className={styles.copyright}>
        &copy; {new Date().getFullYear()} {schoolName}. All rights reserved.
      </div>
    </footer>
  );
}
