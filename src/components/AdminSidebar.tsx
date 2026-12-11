"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import styles from "./AdminSidebar.module.css";

export default function AdminSidebar({ logoUrl }: { logoUrl?: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const closeMenu = () => setMobileOpen(false);

  const menuItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: "📊" },
    { name: "Gallery", path: "/admin/dashboard/gallery", icon: "🖼️" },
    { name: "Announcements", path: "/admin/dashboard/announcements", icon: "📢" },
    { name: "About Us", path: "/admin/dashboard/about", icon: "👥" },
    { name: "Contact Info", path: "/admin/dashboard/contact", icon: "📞" },
    { name: "Hero Settings", path: "/admin/dashboard/hero", icon: "🖼️" },
    { name: "Settings", path: "/admin/dashboard/settings", icon: "⚙️" },
  ];

  return (
    <>
      <button 
        className={styles.hamburger} 
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? "✕" : "☰"}
      </button>

      <div 
        className={`${styles.overlay} ${mobileOpen ? styles.open : ''}`} 
        onClick={closeMenu}
      />

      <aside className={`${styles.sidebar} ${mobileOpen ? styles.open : ''}`}>
        <div className={styles.header}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", justifyContent: "center" }}>
            {logoUrl ? (
              <img
                src={logoUrl}
                alt="Maa Saraswati Gyan Mandir Logo"
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "2px solid #FFD700",
                  flexShrink: 0,
                }}
              />
            ) : (
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #FFFF00, #FF0033)",
                  color: "#000",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                  fontSize: "0.85rem",
                  border: "2px solid #FFD700",
                  flexShrink: 0,
                }}
              >
                MSGM
              </div>
            )}
            <div style={{ textAlign: "left", lineHeight: 1.2 }}>
              <div style={{ color: "#FFD700", fontWeight: 800, fontSize: "0.95rem" }}>
                Maa Saraswati Gyan Mandir
              </div>
            </div>
          </div>
          <h2>Admin Panel</h2>
        </div>

        <nav className={styles.nav}>
          {menuItems.map(item => (
            <Link 
              key={item.path} 
              href={item.path}
              onClick={closeMenu}
              className={`${styles.link} ${pathname === item.path ? styles.active : ''}`}
            >
              <span>{item.icon}</span> {item.name}
            </Link>
          ))}
        </nav>

        <a
          href="https://erp-chi-teal.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.manageSchoolBtn}
        >
          🏫 Manage School
        </a>

        <button onClick={handleLogout} className={styles.logoutBtn}>
          🚪 Logout
        </button>
      </aside>
    </>
  );
}
