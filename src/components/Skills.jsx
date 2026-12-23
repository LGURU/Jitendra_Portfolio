import React, { useState } from "react";
import {
  Network,
  Cloud,
  Server,
  ShieldCheck,
  Terminal,
  Database,
} from "lucide-react";
import AreaTabs from "./AreaTabs";
const skills = [
  [
    Network,
    "Networking",
    "LAN/WAN, VPN, wireless networks, optical fiber, DNS, load balancing",
  ],
  [
    Server,
    "Servers & OS",
    "Ubuntu, CentOS, Mint, Windows Server, macOS, Apache, Nginx, Tomcat",
  ],
  [
    ShieldCheck,
    "Security",
    "Firewalls, SSL, AWS IAM, Cloudflare, server hardening",
  ],
  [
    Cloud,
    "Cloud & Virtualization",
    "AWS EC2, S3, RDS, Lightsail, Route 53, Google Cloud, VPS",
  ],
  [
    Terminal,
    "Tools & DevOps",
    "Git, GitHub Actions, Bash, SSH, RDP, cPanel, WHM, Plesk",
  ],
  [Database, "Databases", "MySQL, MariaDB, MongoDB Atlas, PostgreSQL"],
];
const groups = [
  [Network, "Infrastructure", [0, 1]],
  [Cloud, "Cloud & DevOps", [3, 4]],
  [ShieldCheck, "Security & Data", [2, 5]],
];
export default function Skills() {
  const [filter, change] = useState(0);
  return (
    <div className="expertise skillSet">
      <AreaTabs
        items={groups}
        focus={filter}
        choose={change}
        prefix="skill-"
        label="Technical skills"
      />
      <div className="areaPanels">
        {groups.map(([, label, indices], i) => (
          <div
            className="skillPair"
            role="tabpanel"
            key={label}
            id={"skill-area-" + i}
            aria-labelledby={"skill-tab-" + i}
            aria-hidden={filter !== i}
            tabIndex={filter === i ? 0 : -1}
            style={{ "--direction": Math.sign(i - filter) }}
          >
            {indices.map((index) => {
              const [Icon, title, text] = skills[index];
              return (
                <div className="skillGroup" key={title}>
                  <h3>
                    <Icon aria-hidden="true" />
                    {title}
                  </h3>
                  <ul>
                    {text.split(", ").map((t) => (
                      <li key={t}>
                        {t === "macOS"
                          ? t
                          : t.charAt(0).toUpperCase() + t.slice(1)}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
// Native modal provides keyboard focus management and Escape handling.
