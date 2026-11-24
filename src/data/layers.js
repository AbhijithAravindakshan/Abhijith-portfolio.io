/** One entry per cloud layer. `focus` drives which ring the 3D model highlights. */
export const layers = [
  {
    id: "identity",
    focus: 0,
    eyebrow: "Layer · Identity",
    title: "Who gets in.",
    lede: "Every environment starts with accounts and access. I have handled user accounts and Active Directory across Windows and Linux estates, and I am mapping that experience to Microsoft Entra ID.",
    today: [
      "Active Directory",
      "User account management",
      "Windows and Linux systems",
    ],
    azure: [
      "Microsoft Entra ID",
      "Role-based access control",
      "Conditional Access",
    ],
  },
  {
    id: "network",
    focus: 1,
    eyebrow: "Layer · Network",
    title: "What can talk to what.",
    lede: "At Sky Information I configured switches and VLANs to segment traffic and tracked down connectivity faults. The same thinking carries over to virtual networks and security groups.",
    today: [
      "Switches and VLANs",
      "Routing and TCP/IP",
      "Wireshark, Nmap",
      "Firewall basics, CCNA trained",
    ],
    azure: ["Virtual Networks", "Network security groups", "Azure Firewall"],
  },
  {
    id: "detection",
    focus: 2,
    eyebrow: "Layer · Detection",
    title: "Seeing it happen.",
    lede: "I built a home SOC lab on Wazuh with custom rules that catch brute-force attacks, and I monitored network health with Wazuh at work. Microsoft Sentinel is the same discipline at cloud scale.",
    today: [
      "Wazuh, Splunk",
      "Log analysis",
      "Custom detection rules",
      "Incident response",
    ],
    azure: [
      "Microsoft Sentinel",
      "Defender for Cloud alerts",
      "Log queries with KQL",
    ],
  },
  {
    id: "posture",
    focus: 3,
    eyebrow: "Layer · Posture",
    title: "Finding the gaps first.",
    lede: "I run Nessus vulnerability scans, write the risk reports, and test web apps for injection and authentication flaws. In Azure, Defender for Cloud and Policy do this continuously.",
    today: [
      "Nessus assessments",
      "OWASP Top 10, Burp Suite, SQLmap",
      "Metasploit",
      "CEH v12, Certified Penetration Tester",
    ],
    azure: ["Defender for Cloud", "Secure Score", "Azure Policy"],
  },
];
