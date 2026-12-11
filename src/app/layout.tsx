import type { Metadata } from "next";
import "./globals.css";
import { SCHOOL_CONFIG } from "@/lib/schoolConfig";

export const metadata: Metadata = {
  title: `${SCHOOL_CONFIG.brandName} | Khaniyadhana & Redi Chauraha, Shivpuri (MP)`,
  description: `Official website of ${SCHOOL_CONFIG.brandName} (${SCHOOL_CONFIG.classesFull}). Branches at Khaniyadhana, Shivpuri (MP) (Est. 2012) and Redi Chauraha, Shivpuri (MP) (Est. 2026).`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
