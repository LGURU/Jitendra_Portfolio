import React from "react";
import { siWhatsapp } from "simple-icons";
import { Mail, Globe } from "lucide-react";

const email = "jitendra.choudhary1162@gmail.com";
export default function Contact() {
  return (
    <div className="wrap contactPanel">
      <h2>
        Let’s <em>connect.</em>
      </h2>
      <p>For job opportunities and freelance IT projects, reach me at</p>
      <a className="emailLink" href={"mailto:" + email}>
        <Mail aria-hidden="true" />
        {email}
      </a>
      <div className="profiles">
        <a href="https://in.linkedin.com/in/jeet-choudhary">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2ZM4.3 9.3h3.2v10.4H4.3zM5.9 4a1.87 1.87 0 1 0 0 3.74A1.87 1.87 0 1 0 5.9 4ZM9.6 9.3h3.1v1.42h.05C13.2 9.9 14.25 9 15.9 9c3.38 0 4 2.2 4 5.1v5.6h-3.25v-5c0-1.22-.02-2.8-1.72-2.8-1.75 0-2.08 1.33-2.08 2.71v5.09H9.6Z"
            />
          </svg>
          LinkedIn
        </a>
        <a href="https://www.linuxguru.co.in">
          <Globe aria-hidden="true" />
          Linux Guru
        </a>
      </div>
    </div>
  );
}

export function WhatsAppButton() {
  return (
    <a
      className="whatsapp"
      href="https://wa.me/917441111102"
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
        <path d={siWhatsapp.path} />
      </svg>
      Chat on WhatsApp
    </a>
  );
}
