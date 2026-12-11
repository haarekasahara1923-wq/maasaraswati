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
        {logoUrl ? (
          <img
            src={logoUrl}
            alt={`${schoolName} Logo`}
            style={{
              width: "170px",
              height: "64px",
              borderRadius: "8px",
              objectFit: "contain",
            }}
          />
        ) : (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "6px 12px",
              borderRadius: "10px",
              border: "1.5px dashed rgba(26, 35, 126, 0.35)",
              background: "rgba(255, 253, 249, 0.9)",
            }}
          >
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #FFFF00, #FF0033)",
                color: "#000",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "0.95rem",
                flexShrink: 0,
              }}
            >
              MSGM
            </div>
            <div style={{ lineHeight: 1.15 }}>
              <div
                style={{
                  fontWeight: 800,
                  fontSize: "0.95rem",
                  color: "#1a237e",
                }}
              >
                {schoolName}
              </div>
              <div style={{ fontSize: "0.7rem", color: "#666" }}>
                Logo Placeholder (Nur. to 12th)
              </div>
            </div>
          </div>
        )}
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
