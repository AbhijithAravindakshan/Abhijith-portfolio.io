/**
 * Put certificate files in /public/certs and set `file` to the public path.
 * Add `url` when a credential should link to its online verification page.
 */
export const credentialGroups = [
  {
    heading: "Certifications",
    items: [
      {
        title: "Certified Ethical Hacker v12",
        issuer: "EC-Council",
        mono: "EC",
        file: "/certs/ceh.png",
      },
      {
        title: "Certified Penetration Tester",
        issuer: "Red Team Hacker Academy",
        mono: "RT",
        file: "/certs/cpt-v3.png",
      },
      {
        title: "Coursera Professional Certificate",
        issuer: "Coursera",
        mono: "CO",
        url: "https://www.coursera.org/account/accomplishments/professional-cert/certificate/F0QS5PZXFG88",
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
