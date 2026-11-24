/**
 * Project case studies. `extras` are rendered in order below the Goal / Built /
 * Outcome trio. Supported extra kinds: code, severity, outline, table.
 */
export const projects = [
  {
    id: "soc",
    tab: "Home SOC Lab",
    title: "Home SOC Lab",
    caseNo: "Case 1 of 3 · Detection",
    tags: ["Wazuh", "SIEM", "Log monitoring", "Detection rules"],
    flowLabel: "How the lab fits together",
    flow: [
      ["Lab VMs", "Machines that generate logs and events"],
      ["Wazuh agents", "Send those logs to one place"],
      ["Wazuh manager", "Decodes events and applies rules"],
      ["Alerts", "Brute-force attempts appear on the dashboard"],
    ],
    goal: "See what is happening on every lab machine from a single console.",
    built:
      "A Wazuh SIEM that centralises VM logs, plus custom rules that detect brute-force attacks.",
    outcome:
      "Repeated failed logins raise an alert, which improved how quickly I can detect and respond to an attack.",
    extras: [
      {
        kind: "code",
        file: "local_rules.xml",
        note: "Illustrative example of the rule format",
        /* token classes: c = comment, k = keyword, v = value, '' = plain */
        lines: [
          [["c", "<!-- Alert when one source fails SSH logins repeatedly -->"]],
          [
            ["k", "<group"],
            ["", " name="],
            ["v", '"local,sshd,brute_force,"'],
            ["k", ">"],
          ],
          [
            ["", "  "],
            ["k", "<rule"],
            ["", " id="],
            ["v", '"100100"'],
            ["", " level="],
            ["v", '"10"'],
            ["", " frequency="],
            ["v", '"6"'],
            ["", " timeframe="],
            ["v", '"60"'],
            ["k", ">"],
          ],
          [
            ["", "    "],
            ["k", "<if_matched_sid>"],
            ["", "5716"],
            ["k", "</if_matched_sid>"],
          ],
          [
            ["", "    "],
            ["k", "<same_source_ip"],
            ["", " "],
            ["k", "/>"],
          ],
          [
            ["", "    "],
            ["k", "<description>"],
            [
              "",
              "Possible brute force: repeated failed logins from one source",
            ],
            ["k", "</description>"],
          ],
          [
            ["", "  "],
            ["k", "</rule>"],
          ],
          [["k", "</group>"]],
        ],
      },
    ],
  },
  {
    id: "scan",
    tab: "Vulnerability Scan",
    title: "Network Vulnerability Scan",
    caseNo: "Case 2 of 3 · Posture",
    tags: ["Nessus", "CVSS", "Risk reporting"],
    flowLabel: "Scan workflow",
    flow: [
      ["Find hosts", "Define what is in scope"],
      ["Scan", "Run Nessus against the network"],
      ["Rank", "Order findings by severity"],
      ["Report", "Write up the risk clearly"],
      ["Advise", "Recommend fixes to apply"],
    ],
    goal: "Find the weak points in a network before an attacker does.",
    built:
      "Nessus vulnerability scans of the network, with the results turned into risk reports.",
    outcome:
      "Actionable reports that informed mitigation priorities and strengthened security posture.",
    extras: [
      {
        kind: "severity",
        title: "Severity scale",
        note: "CVSS v3 bands used to rank findings",
        bands: [
          ["s-c", "Critical 9.0–10.0"],
          ["s-h", "High 7.0–8.9"],
          ["s-m", "Medium 4.0–6.9"],
          ["s-l", "Low 0.1–3.9"],
        ],
      },
      {
        kind: "outline",
        title: "Risk report",
        note: "Outline",
        items: [
          "Summary for non-technical readers",
          "Scope and method",
          "Findings ranked by severity",
          "Recommended fix for each finding",
        ],
      },
    ],
  },
  {
    id: "web",
    tab: "Web App Assessments",
    title: "Web App Security Assessments",
    caseNo: "Case 3 of 3 · Application",
    tags: ["DVWA", "OWASP Top 10", "Burp Suite", "sqlmap"],
    flowLabel: "Assessment workflow",
    flow: [
      ["Map", "Understand pages, inputs and logins"],
      ["Probe", "Test inputs against OWASP Top 10 risks"],
      ["Confirm", "Prove the flaw in the lab"],
      ["Document", "Record steps and impact"],
      ["Fix", "Give remediation guidance"],
    ],
    goal: "Find the flaws attackers use most often against web applications.",
    built:
      "Security assessments of an intentionally vulnerable app, guided by the OWASP Top 10.",
    outcome:
      "Uncovered SQL injection, XSS and authentication flaws, each with remediation guidance.",
    extras: [
      {
        kind: "table",
        head: ["Flaw", "Where I tested it", "Fix I recommended"],
        rows: [
          [
            "SQL injection",
            "DVWA SQL Injection module",
            "Parameterised queries and input validation",
          ],
          [
            "Cross-site scripting",
            "DVWA reflected and stored XSS modules",
            "Output encoding and input validation",
          ],
          [
            "Authentication flaws",
            "DVWA Brute Force and login pages",
            "Account lockout, strong passwords and MFA",
          ],
        ],
      },
    ],
  },
];
