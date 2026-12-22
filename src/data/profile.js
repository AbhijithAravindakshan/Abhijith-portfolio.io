export const profile = {
  name: "Abhijith A",
  initials: "AA",
  role: "Network & security engineer",
  /** Put a file in /public (e.g. '/portrait.jpg') and set it here to show a photo. */
  photo: "/portrait.jpg",
  email: "abhijitha.ksa15@gmail.com",
  phone: "+966 590 630 790",
  location: "Riyadh, Saudi Arabia",
  timezone: "Asia/Riyadh",
  workAuth: "Transferable Iqama",
  languages:
    "English (fluent), Malayalam (native), Tamil (intermediate), Hindi",
  heroEyebrow: "Riyadh · Portfolio 2026",
  heroLede:
    "Network and cybersecurity engineer with SOC, vulnerability management and penetration testing experience, now building toward Azure cloud security.",
  chips: [
    { label: "CEH v12" },
    { label: "Top 4% on TryHackMe" },
    { label: "Transferable Iqama" },
    { label: "Azure certification in progress", azure: true },
  ],
};

/** `key` matches the data-nav attribute of each section. */
export const navLinks = [
  { key: "home", href: "#home", label: "Home" },
  { key: "layers", href: "#identity", label: "Layers" },
  { key: "journey", href: "#journey", label: "Journey" },
  { key: "projects", href: "#projects", label: "Projects" },
  { key: "credentials", href: "#credentials", label: "Credentials" },
  { key: "contact", href: "#contact", label: "Contact" },
];
