export interface BranchInfo {
  id: "khaniyadhana" | "redi-chauraha";
  name: string;
  shortName: string;
  address: string;
  establishedYear: string;
  classes: string;
  principalName: string;
  principalDesignation: string;
  mapQuery: string;
  mapEmbedUrl: string;
}

export const SCHOOL_CONFIG = {
  brandName: "Maa Saraswati Gyan Mandir",
  shortName: "Maa Saraswati Gyan Mandir",
  tagline: "Empowering Minds · Shaping Futures · Building Leaders",
  classes: "Nur. to 12th",
  classesFull: "Nursery to 12th Standard",
  directorName: "Mr Shobharam Jha",
  directorDesignation: "Director, Maa Saraswati Gyan Mandir",
  email: "shobharamjha@gmail.com",
  whatsappNumber: "919977887277",
  contactNumbers: [
    "9977887277",
    "9691653329",
    "9669989344",
    "9977271087",
  ],
  primaryPhone: "9977887277",
  maxUploadSizeBytes: 100 * 1024 * 1024, // 100 MB
  maxUploadSizeMB: 100,
  branches: [
    {
      id: "khaniyadhana",
      name: "Branch 1 — Khaniyadhana, Shivpuri (MP)",
      shortName: "Khaniyadhana Branch",
      address: "Khaniyadhana, Shivpuri (MP)",
      establishedYear: "2012",
      classes: "Nur. to 12th",
      principalName: "Miss Somya Jha",
      principalDesignation: "Principal — Khaniyadhana Branch, Shivpuri (MP)",
      mapQuery: "Khaniyadhana, Shivpuri, Madhya Pradesh",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=Khaniyadhana%2C%20Shivpuri%2C%20Madhya%20Pradesh&t=&z=13&ie=UTF8&iwloc=&output=embed",
    },
    {
      id: "redi-chauraha",
      name: "Branch 2 — Redi Chauraha, Shivpuri (MP)",
      shortName: "Redi Chauraha Branch",
      address: "Redi Chauraha, Shivpuri (MP)",
      establishedYear: "2026",
      classes: "Nur. to 12th",
      principalName: "Mr Narendra Yadav (Advocate)",
      principalDesignation: "Principal — Redi Chauraha Branch, Shivpuri (MP)",
      mapQuery: "Redi Chauraha, Shivpuri, Madhya Pradesh",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=Redi%20Chauraha%2C%20Shivpuri%2C%20Madhya%20Pradesh&t=&z=13&ie=UTF8&iwloc=&output=embed",
    },
  ] as BranchInfo[],
};

export function getBranchLabel(branchId?: string | null): string {
  const found = SCHOOL_CONFIG.branches.find((b) => b.id === branchId);
  return found ? found.address : SCHOOL_CONFIG.branches[0].address;
}
