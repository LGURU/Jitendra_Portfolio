import React from "react";
import {
  siLinux,
  siGit,
  siMongodb,
  siPostgresql,
  siNodedotjs,
  siGooglecloud,
  siNginx,
  siGithub,
  siCloudflare,
  siUbuntu,
  siMysql,
} from "simple-icons";

const technologies = [
  siLinux,
  siGooglecloud,
  siUbuntu,
  siNginx,
  siGithub,
  siCloudflare,
  siMysql,
  siGit,
  siMongodb,
  siNodedotjs,
  siPostgresql,
];
function BrandMark({ icon }) {
  if (icon === siGooglecloud)
    return (
      <svg viewBox="0 0 32 26" aria-hidden="true">
        <path
          fill="#EA4335"
          d="M20.5 7.4A7.1 7.1 0 0 0 9.6 11L4.5 9.2A12.5 12.5 0 0 1 24.4 3.5Z"
        />
        <path
          fill="#4285F4"
          d="M24.4 3.5Q27 5.8 27.8 9A9 9 0 0 1 23 25.6H16V20.2H23A3.65 3.65 0 1 0 22.7 13Q22.8 9.5 20.5 7.4Z"
        />
        <path
          fill="#34A853"
          d="M16 25.6H9A9 9 0 0 1 2.6 23L6.4 19.2Q7.4 20.2 9 20.2H16Z"
        />
        <path
          fill="#FBBC04"
          d="M2.6 23A9 9 0 1 1 18 16.6H12.6A3.6 3.6 0 1 0 6.4 19.2Z"
        />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}
export default function Stack() {
  return (
    <div className="stack" role="region" aria-label="Technologies">
      <div className="logoRail">
        <div className="logoTrack">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1}>
              {technologies.map((icon) => (
                <li
                  key={icon.title}
                  style={{
                    "--brand":
                      icon === siGithub ? "var(--ink)" : "#" + icon.hex,
                  }}
                >
                  <BrandMark icon={icon} />
                  {icon.title}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
