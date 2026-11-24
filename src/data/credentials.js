/**
 * To attach a real certificate, put the file in /public/certs and set
 * `file: '/certs/name.pdf'` (or .jpg / .png). The card then gets a
 * "View certificate" button that opens it in the viewer.
 */
export const credentialGroups = [
  {
    heading: "Certifications",
    items: [
      {
        title: "Certified Ethical Hacker v12",
        issuer: "EC-Council",
        mono: "EC",
        file: "",
      },
      {
        title: "Certified Penetration Tester",
        issuer: "Red Team Hacker Academy",
        mono: "RT",
        file: "",
      },
    ],
  },
  {
    heading: "Course completions",
    items: [
      {
        title: "Introduction to Cybersecurity",
        issuer: "EC-Council",
        mono: "EC",
        file: "",
      },
      {
        title: "Cybersecurity Essentials",
        issuer: "EC-Council",
        mono: "EC",
        file: "",
      },
      {
        title: "SQL Injection Attacks",
        issuer: "EC-Council",
        mono: "EC",
        file: "",
      },
    ],
  },
  {
    heading: "In progress",
    items: [
      {
        title: "Azure certification",
        issuer: "Microsoft Azure",
        mono: "AZ",
        inProgress: true,
      },
    ],
  },
];

export const practice = {
  name: "TryHackMe",
  detail: "Active player, ranked in the top 4%",
};
export const spokenLanguages = {
  main: "Malayalam (native), English (fluent)",
  more: "Tamil (intermediate), Hindi",
};
