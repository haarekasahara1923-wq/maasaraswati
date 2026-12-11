"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import styles from "./Header.module.css";
import { SCHOOL_CONFIG } from "@/lib/schoolConfig";

interface HeaderProps {
  phone?: string;
  schoolName?: string;
  logoUrl?: string;
}

export default function Header({
  phone = SCHOOL_CONFIG.primaryPhone,
  schoolName = SCHOOL_CONFIG.brandName,
  logoUrl,
}: HeaderProps) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact Us", path: "/contact" },
  ];

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logoContainer} onClick={closeMenu}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={`${schoolName} Logo`}
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid #FFD700",
                flexShrink: 0,
              }}
            />
          ) : (
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #FFFF00, #FF0033)",
                color: "#000",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "0.95rem",
                border: "2px solid #FFD700",
                flexShrink: 0,
              }}
            >
              MSGM
            </div>
          )}
          <div style={{ lineHeight: 1.2 }}>
            <div
              style={{
                fontWeight: 800,
                fontSize: "clamp(0.95rem, 1.6vw, 1.25rem)",
                color: "#FFD700",
                letterSpacing: "0.2px",
              }}
            >
              {schoolName}
            </div>
            <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.85)" }}>
              Nur. to 12th • Shivpuri (MP)
            </div>
          </div>
        </div>
      </Link>

      <nav className={`${styles.nav} ${isMobileMenuOpen ? styles.navOpen : ""}`}>
        {navLinks.map((link) => (
          <Link
            key={link.path}
            href={link.path}
            onClick={closeMenu}
            className={`${styles.navLink} ${
              pathname === link.path ? styles.active : ""
            }`}
          >
            {link.name}
          </Link>
        ))}
      </nav>

      <div className={styles.headerRight}>
        <a href={`tel:${phone}`} className={styles.callButton}>
          📞 <span className={styles.callText}>Call Now</span>
        </a>
        <button
          className={styles.hamburger}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}
