import React, { useEffect, useState } from "react";
import {
  GraduationCap,
  Sun,
  Moon,
  House,
  UserRound,
  BriefcaseBusiness,
  Download,
  ArrowUpRight,
  Mail,
  Network,
  Cloud,
  Server,
  Terminal,
  MapPin,
  ArrowUp,
  Layers,
  ChevronRight,
} from "lucide-react";
import resumeUrl from "./assets/Jitendra-Choudhary.pdf";
import GlobeArt from "./components/GlobeArt";
import Stack from "./components/Stack";
import AreaTabs from "./components/AreaTabs";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact, { WhatsAppButton } from "./components/Contact";

const nav = [
  "Home",
  "About",
  "Skills",
  "Experience",
  "Projects",
  "Education",
  "Contact",
];
const navIcons = [
  House,
  UserRound,
  Terminal,
  BriefcaseBusiness,
  Layers,
  GraduationCap,
  Mail,
];
const focusAreas = [
  [
    Cloud,
    "Cloud",
    "I deploy Linux servers on AWS and Google Cloud, configure storage and manage access.",
  ],
  [
    Network,
    "Networks",
    "I diagnose connectivity problems and support wired, wireless and VPN connections.",
  ],
  [
    Server,
    "Linux",
    "I restore Linux servers after crashes and maintain web hosting, databases and backups.",
  ],
];
export default function App() {
  const [focus, choose] = useState(0);
  const [paused, setPaused] = useState(
    () => matchMedia("(prefers-reduced-motion:reduce)").matches,
  );
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion:reduce)");
    function updateMotion() {
      setPaused(motion.matches);
    }
    motion.addEventListener("change", updateMotion);
    const observer = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("shown");
            observer.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px 80px" },
    );
    document
      .querySelectorAll(
        "section:not(#Home):not(#Experience)>.wrap,#Experience .job:not(#previousRoles .job)",
      )
      .forEach((el) => {
        el.classList.add("reveal");
        observer.observe(el);
      });
    return () => {
      motion.removeEventListener("change", updateMotion);
      observer.disconnect();
    };
  }, []);
  const [light, toggle] = useState(() => {
      try {
        return localStorage.theme === "light";
      } catch {
        return false;
      }
    }),
    [open, menu] = useState(false),
    [active, set] = useState("Home");
  React.useLayoutEffect(() => {
    document.body.className = light ? "light" : "";
    try {
      localStorage.theme = light ? "light" : "dark";
    } catch {}
  }, [light]);
  const menuButton = React.useRef(null);
  useEffect(() => {
    const sections = nav.map((n) => document.getElementById(n));
    function sync() {
      const last = sections
        .filter((el) => el.getBoundingClientRect().top <= 115)
        .pop();
      set(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 3
          ? "Contact"
          : last?.id || "Home",
      );
    }
    const desktop = matchMedia("(min-width:1080px)");
    function reset() {
      menu(false);
    }
    desktop.addEventListener("change", reset);
    sync();
    addEventListener("scroll", sync, { passive: true });
    addEventListener("resize", sync);
    return () => {
      desktop.removeEventListener("change", reset);
      removeEventListener("scroll", sync);
      removeEventListener("resize", sync);
    };
  }, []);
  function links(mobile) {
    return nav.map((n, i) => {
      if (!mobile && n === "Contact") return null;
      const Icon = navIcons[i];
      return (
        <a
          key={n}
          aria-current={active === n ? "location" : undefined}
          href={"#" + n}
          style={{ "--order": i }}
          onClick={() => {
            menu(false);
            if (mobile) {
              const section = document.getElementById(n);
              section.tabIndex = -1;
              section.focus({ preventScroll: true });
            }
          }}
        >
          {mobile && <Icon aria-hidden="true" />}
          {n === "Education" ? "Education & Training" : n}
          {mobile && <ChevronRight aria-hidden="true" />}
        </a>
      );
    });
  }
  return (
    <>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) {
            menu(false);
            menuButton.current.focus();
          }
        }}
        onBlur={(e) => {
          if (
            open &&
            e.relatedTarget &&
            !e.currentTarget.contains(e.relatedTarget)
          )
            menu(false);
        }}
      >
        <div className="wrap bar">
          <a
            className="logo"
            aria-label="Jitendra Choudhary home"
            href="#Home"
            onClick={() => menu(false)}
          >
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <path
                d="M6 11L20 3L34 11V28L20 36L6 28Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              />
              <path
                d="M12 15L18 20L12 25"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              />
              <path
                className="cursor"
                d="M21 25H29"
                stroke="currentColor"
                strokeWidth="3"
              />
            </svg>
          </a>
          <nav className="wideNav" aria-label="Main">
            {links(false)}
          </nav>
          <button
            className="themeSwitch"
            aria-label={"Switch to " + (light ? "dark" : "light") + " mode"}
            onClick={() => toggle(!light)}
          >
            {light ? <Moon /> : <Sun />}
          </button>
          <a
            aria-current={active === "Contact" ? "location" : undefined}
            className="talk"
            href="#Contact"
            onClick={() => menu(false)}
          >
            Let’s talk <ArrowUpRight />
          </a>
          <button
            className="mobile"
            ref={menuButton}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobileNav"
            onClick={() => menu(!open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
        <div
          className="navShade"
          data-open={open}
          aria-hidden="true"
          onClick={() => menu(false)}
        />
        <nav aria-label="Mobile" id="mobileNav" inert={!open} data-open={open}>
          {links(true)}
        </nav>
      </header>
      <main>
        <section id="Home">
          <div className="wrap hero">
            <div className="intro">
              <small>
                <i aria-hidden="true" />
                Hi, I’m
              </small>
              <h1>
                Jitendra
                <br />
                <em>Choudhary</em>
              </h1>
              <h2>IT &amp; Networking Engineer</h2>
              <p>
                I manage Linux servers, deploy applications on AWS and Google
                Cloud, and keep business networks connected.
              </p>
              <div className="actions">
                <a className="btn" href="#Contact">
                  Contact Me <ArrowUpRight aria-hidden="true" />
                </a>
                <a
                  className="btn outline"
                  href={resumeUrl}
                  download="Jitendra-Choudhary.pdf"
                >
                  <Download aria-hidden="true" />
                  Download CV
                </a>
              </div>
            </div>
            <div
              className="scene"
              onPointerMove={(e) => {
                if (paused || e.pointerType !== "mouse") return;
                let r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty(
                  "--dx",
                  ((e.clientX - r.left) / r.width - 0.5) * 22 + "px",
                );
                e.currentTarget.style.setProperty(
                  "--dy",
                  ((e.clientY - r.top) / r.height - 0.5) * 18 + "px",
                );
              }}
              onPointerLeave={(e) => {
                e.currentTarget.style.removeProperty("--dx");
                e.currentTarget.style.removeProperty("--dy");
              }}
            >
              <GlobeArt light={light} paused={paused} />
            </div>
          </div>
        </section>
        <Stack />
        <section id="About">
          <div className="wrap split">
            <div>
              <small>01 / Profile</small>
              <h2>
                About me<span>.</span>
              </h2>
              <div className="location">
                <MapPin /> Indore, India
              </div>
            </div>
            <div>
              <p>
                I’m a systems and network engineer based in Indore, India. Since
                2009, my work has spanned hands-on technical support, Linux
                administration and cloud operations.
              </p>
              <p>
                I troubleshoot network outages, restore servers after crashes
                and help teams deploy applications on AWS and Google Cloud. I
                also explain what went wrong in language people outside IT can
                understand.
              </p>
              <div className="expertise">
                <AreaTabs
                  items={focusAreas}
                  focus={focus}
                  choose={choose}
                  prefix=""
                  label="Areas of expertise"
                />
                {/* Shared grid cell keeps the tallest description in the layout at every width. */}
                <div className="areaPanels">
                  {focusAreas.map(([, label, description], i) => (
                    <p
                      role="tabpanel"
                      key={label}
                      id={"area-" + i}
                      aria-labelledby={"tab-" + i}
                      aria-hidden={focus !== i}
                      tabIndex={focus === i ? 0 : -1}
                      style={{ "--direction": Math.sign(i - focus) }}
                    >
                      {description}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="Skills">
          <div className="wrap">
            <small>02 / Expertise</small>
            <h2>
              Technical skills<span>.</span>
            </h2>
            <Skills />
          </div>
        </section>
        <section id="Experience">
          <div className="wrap split">
            <div>
              <small>03 / Career</small>
              <h2>
                Experience<span>.</span>
              </h2>
            </div>
            <Experience />
          </div>
        </section>
        <section id="Projects">
          <div className="wrap">
            <small>04 / Selected work</small>
            <h2>
              Projects<span>.</span>
            </h2>
            <Projects />
          </div>
        </section>
        <Education />
        <section id="Contact">
          <Contact />
        </section>
      </main>
      <footer className="wrap bar">
        <div>© {new Date().getFullYear()} Jitendra Choudhary</div>
        <a href="#Home">
          Back to top <ArrowUp />
        </a>
      </footer>
      <WhatsAppButton />
    </>
  );
}
