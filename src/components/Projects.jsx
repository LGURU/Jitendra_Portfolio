import React, { useState } from "react";
import {
  X,
  ArrowUpRight,
  Cloud,
  Server,
  Database,
  Globe,
  Layers,
  GitBranch,
  Monitor,
  Laptop,
  HardDrive,
  FileText,
  CodeXml,
  Rocket,
  Check,
  KeyRound,
  Settings,
  Archive,
  LockKeyhole,
  Waypoints,
  ChevronRight,
} from "lucide-react";

const work = [
  [
    Layers,
    "IT asset inventory",
    "Employee computers and other IT devices needed a common record. I built an internal website where staff could enter equipment details.",
    "The team had one place to register systems and devices.",
    "Web application",
  ],
  [
    GitBranch,
    "Automated deployments",
    "Application releases needed a repeatable deployment process. I configured CI/CD pipelines and managed authentication for AWS access.",
    "The pipelines automated application deployment.",
    "GitHub Actions · AWS IAM",
  ],
  [
    Cloud,
    "Cloud server administration",
    "Cloud workloads needed provisioned servers and storage. I configured Linux instances, expanded storage and set up monitoring and backups.",
    "Applications had configured cloud servers with backup support.",
    "AWS EC2 · Google Cloud · Linux",
  ],
  [
    Globe,
    "Web traffic routing",
    "Hosted sites needed domain routing and encrypted connections. I configured DNS, virtual hosts, SSL certificates, reverse proxies and load balancing.",
    "The sites could receive HTTPS traffic through their configured domains.",
    "DNS · SSL · Reverse proxy",
  ],
];
const flows = [
  ["IT devices", "Inventory website", "Equipment records"],
  ["GitHub Actions", "CI/CD pipeline", "Deployment"],
  ["Cloud resources", "Linux instance", "Backup"],
  ["Browser", "HTTPS proxy", "Web server"],
];
// Decorative, conceptual diagrams only. Each card uses the same color in its dialog.
const diagrams = [
  [
    "#53e7ff",
    "#00748c",
    [Monitor, Laptop, Database, FileText],
    "I built a website to register employee computers and other IT equipment in one place.",
  ],
  [
    "#be9aff",
    "#7241bc",
    [CodeXml, KeyRound, Check, Rocket],
    "I configured GitHub Actions to automate releases and managed AWS access for deployments.",
  ],
  [
    "#62edc7",
    "#00775e",
    [Server, Settings, HardDrive, Archive],
    "I configured Linux cloud servers, expanded storage and set up monitoring and backups.",
  ],
  [
    "#89b5ff",
    "#285aaa",
    [Monitor, Globe, LockKeyhole, Server],
    "I configured DNS, SSL, reverse proxies and load balancing for hosted websites.",
  ],
];
function tint(i) {
  return { "--neon": diagrams[i][0], "--day": diagrams[i][1] };
}
function ProjectArt({ index }) {
  const Core = [Layers, GitBranch, Cloud, Waypoints][index];
  return (
    <div className="diagram" aria-hidden="true">
      <svg className="routes" viewBox="0 0 480 180" fill="none">
        {[0, 1, 2, 3].map((j) => (
          <g
            key={j}
            transform={`translate(240 90) scale(${j < 2 ? -1 : 1} ${j % 2 ? 1 : -1})`}
          >
            <path d="M0 0H65L111 46H157" stroke="currentColor" opacity=".45" />
            <path
              className="pulse"
              d="M0 0H65L111 46H157"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="12 170"
              style={{ animationDelay: j * -0.65 + "s" }}
            />
            <circle cx="65" cy="0" r="2.5" fill="currentColor" />
          </g>
        ))}
        {[62, 83].map((r) => (
          <circle
            key={r}
            cx="240"
            cy="90"
            r={r}
            stroke="currentColor"
            opacity=".3"
            strokeDasharray="2 6"
          />
        ))}
        {diagrams[index][2].map((Icon, j) => (
          <g
            key={j}
            transform={`translate(${j < 2 ? 83 : 397} ${j % 2 ? 136 : 44})`}
          >
            <rect
              x="-22"
              y="-22"
              height="44"
              width="44"
              rx="12"
              fill="#0c1932"
              stroke="currentColor"
              strokeOpacity=".6"
            />
            <Icon x="-11" y="-11" width="22" height="22" strokeWidth="1.6" />
          </g>
        ))}
        <g className="chip">
          {[9, 0].map((d) => (
            <rect
              key={d}
              x="198"
              y={44 + d}
              width="84"
              height="84"
              rx="24"
              fill={d ? "#172b49" : "#101f3b"}
              stroke="currentColor"
              strokeOpacity={d ? ".45" : ".9"}
            />
          ))}
          <Core x="217" y="63" width="46" height="46" strokeWidth="1.55" />
        </g>
      </svg>
    </div>
  );
}
export default function Projects() {
  const [selected, select] = useState(0),
    ref = React.useRef(null);
  const [Icon, name, text, result, tools] = work[selected];
  function close(contact = false) {
    const el = ref.current;
    if (el.classList.contains("leaving")) return;
    function finish() {
      el.close();
      el.classList.remove("leaving");
      if (contact) location.hash = "Contact";
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
    el.classList.add("leaving");
    setTimeout(finish, 190);
  }
  return (
    <>
      <div className="grid two cases">
        {work.map(([, title, , , stack], i) => (
          <article className="project" key={title} style={tint(i)}>
            <ProjectArt index={i} />
            <div className="caseBody">
              <h3>{title}</h3>
              <p>{diagrams[i][3]}</p>
              <div className="caseTools">
                {stack.split(" · ").map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <button
                aria-haspopup="dialog"
                aria-label={"View details for " + title}
                onClick={() => {
                  select(i);
                  ref.current.showModal();
                  ref.current.scrollTop = 0;
                }}
              >
                View details <ArrowUpRight />
              </button>
            </div>
          </article>
        ))}
      </div>
      <dialog
        className="caseDialog"
        ref={ref}
        style={tint(selected)}
        aria-labelledby="case"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === ref.current) close();
        }}
      >
        <div>
          <div className="caseBar">
            <small>
              <Icon /> Project {String(selected + 1).padStart(2, "0")}
            </small>
            <button aria-label="Close project details" onClick={() => close()}>
              <X />
            </button>
          </div>
          <div className="caseText">
            <h2 id="case">{name}</h2>
            <div className="caseTools">
              {tools.split(" · ").map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <h3>Challenge</h3>
            <p>{text.split(". ")[0]}.</p>
            <h3>My contribution</h3>
            <p>{text.split(". ").slice(1).join(". ")}</p>
            <figure>
              <figcaption>Conceptual flow</figcaption>
              <div className="steps">
                {flows[selected].map((label, i) => (
                  <React.Fragment key={label}>
                    {i > 0 && <ChevronRight aria-hidden="true" />}
                    <span>{label}</span>
                  </React.Fragment>
                ))}
              </div>
            </figure>
            <h3>Result</h3>
            <p>{result}</p>
            <a
              className="btn"
              href="#Contact"
              onClick={(e) => {
                e.preventDefault();
                close(true);
              }}
            >
              Discuss similar work <ArrowUpRight />
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
