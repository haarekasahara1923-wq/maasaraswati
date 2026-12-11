import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnnouncementBar from "@/components/AnnouncementBar";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { db } from "@/db";
import { announcements, contactInfo, siteSettings } from "@/db/schema";
import { eq, asc } from "drizzle-orm";
import { SCHOOL_CONFIG } from "@/lib/schoolConfig";

export const revalidate = 0;

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let announcementTexts: string[] = [];
  let contact: any = null;
  let settingsMap: Record<string, string> = {};

  try {
    const rows = await db
      .select()
      .from(announcements)
      .where(eq(announcements.isActive, true))
      .orderBy(asc(announcements.displayOrder));
    announcementTexts = rows.map((r) => r.text);
  } catch {
    // fallback to default announcement
  }
  if (announcementTexts.length === 0) {
    announcementTexts = [
      `Welcome to ${SCHOOL_CONFIG.brandName} — Admissions Open (${SCHOOL_CONFIG.classes}) | Khaniyadhana & Redi Chauraha, Shivpuri (MP)!`,
    ];
  }

  try {
    const contactRows = await db.select().from(contactInfo).limit(1);
    if (contactRows.length > 0) contact = contactRows[0];
  } catch {
    // fallback to defaults
  }

  try {
    const settingsRows = await db.select().from(siteSettings);
    settingsRows.forEach((s) => {
      if (s.key && s.value) settingsMap[s.key] = s.value;
    });
  } catch {
    // fallback to defaults
  }

  const schoolName = settingsMap["school_name"] || SCHOOL_CONFIG.brandName;
  const tagline = settingsMap["school_tagline"] || SCHOOL_CONFIG.tagline;
  const logoUrl = settingsMap["school_logo_url"] || "";
  const phone = contact?.phone || SCHOOL_CONFIG.contactNumbers.join(", ");
  const whatsapp = contact?.whatsapp || SCHOOL_CONFIG.whatsappNumber;
  const email = contact?.email || SCHOOL_CONFIG.email;
  const address =
    contact?.address ||
    SCHOOL_CONFIG.branches.map((b) => b.address).join(" | ");

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <AnnouncementBar announcements={announcementTexts} />
      <Header
        phone={SCHOOL_CONFIG.primaryPhone}
        schoolName={schoolName}
        logoUrl={logoUrl}
      />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer
        schoolName={schoolName}
        tagline={tagline}
        address={address}
        phone={phone}
        whatsapp={whatsapp}
        email={email}
        logoUrl={logoUrl}
      />
      <FloatingWhatsApp whatsappNumber={whatsapp} />
    </div>
  );
}
