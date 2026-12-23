import React from "react";
import { GraduationCap, Video, Network, Cloud, MapPin } from "lucide-react";

export default function Education() {
  return (
    <section id="Education" aria-labelledby="education-title">
      <div className="wrap">
        <small>05 / Qualifications</small>
        <h2 id="education-title">
          Education &amp; training<span>.</span>
        </h2>
        <ul className="credentials">
          {[
            [
              GraduationCap,
              "IT Diploma",
              "Computer Hardware & Networking",
              "Global Education Center",
              "Indore",
            ],
            [
              Network,
              "Training & Diploma",
              "CCNA",
              "Network Ace Education",
              "Indore",
            ],
            [Cloud, "Training", "AWS", "Collabera Tact", "Online webinar"],
          ].map(([Icon, kind, title, school, place], i) => {
            const Location = place === "Indore" ? MapPin : Video;
            return (
              <li
                key={school}
                style={{
                  "--neon": ["#53e7ff", "#be9aff", "#62edc7"][i],
                  "--day": ["#00748c", "#7241bc", "#00775e"][i],
                  "--delay": i * 90 + "ms",
                }}
              >
                <div className="credentialType">
                  <span>
                    <Icon aria-hidden="true" />
                  </span>
                  {kind}
                </div>
                <h3>{title}</h3>
                <div className="school">
                  {school}
                  <div>
                    <Location aria-hidden="true" />
                    {place}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
