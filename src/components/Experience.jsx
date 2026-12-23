import React, { useEffect, useState } from "react";
import { ArrowUpRight, ChevronRight, X } from "lucide-react";
import { timeline, responsibilities } from "../data/experience";
export default function Experience() {
  const [expanded, setExpanded] = useState(false);
  const extra = React.useRef(null);
  const tracking = React.useRef(null);
  useEffect(() => () => tracking.current?.disconnect(), []);
  function toggleTimeline(event) {
    tracking.current?.disconnect();
    const section = extra.current;
    if (expanded) {
      // Keep the bottom control in place as the content above it shrinks.
      const control = event.currentTarget;
      const anchor = Math.max(
        110,
        Math.min(innerHeight - 90, control.getBoundingClientRect().top),
      );
      const observer = new ResizeObserver(() => {
        const offset = control.getBoundingClientRect().top - anchor;
        if (Math.abs(offset) > 1)
          window.scrollBy({ top: offset, behavior: "instant" });
        if (!section.offsetHeight) observer.disconnect();
      });
      tracking.current = observer;
      observer.observe(section);
    } else {
      const first = section.querySelector(".job");
      const keyboard = event.detail === 0;
      requestAnimationFrame(() => {
        if (keyboard)
          first.querySelector("button").focus({ preventScroll: true });
        if (first.getBoundingClientRect().top > innerHeight * 0.55) {
          first.scrollIntoView({ block: "start" });
        }
      });
    }
    setExpanded(!expanded);
  }
  const [selected, setSelected] = useState(null);
  const modal = React.useRef(null);
  React.useLayoutEffect(() => {
    if (selected) {
      modal.current.showModal();
      modal.current.scrollTop = 0;
    }
  }, [selected]);
  function renderRole(role) {
    const [date, name, title, text] = role;
    return (
      <div className="job" key={name}>
        <small>{date}</small>
        <h3>{name}</h3>
        <strong>{title}</strong>
        <p>{text}</p>
        <button
          aria-haspopup="dialog"
          aria-label={"More details about " + name}
          onClick={() => setSelected(role)}
        >
          More details <ArrowUpRight aria-hidden="true" />
        </button>
      </div>
    );
  }
  return (
    <div>
      {timeline.slice(0, 3).map(renderRole)}
      <div
        id="previousRoles"
        ref={extra}
        inert={!expanded}
        aria-hidden={!expanded}
      >
        <div>{timeline.slice(3).map(renderRole)}</div>
      </div>
      <button
        className="careerToggle"
        aria-expanded={expanded}
        aria-controls="previousRoles"
        onClick={toggleTimeline}
      >
        {expanded ? "Show Less" : "View All Experience"}{" "}
        <ChevronRight aria-hidden="true" />
      </button>
      <dialog
        ref={modal}
        className="careerModal"
        aria-labelledby="employer"
        onClose={() => setSelected(null)}
        onClick={(e) => {
          if (e.target === modal.current) e.currentTarget.close();
        }}
      >
        {selected && (
          <div>
            <div className="careerTop">
              <small>{selected[0]}</small>
              <button
                aria-label="Close experience details"
                onClick={() => modal.current.close()}
              >
                <X />
              </button>
            </div>
            <div className="careerContent">
              <h2 id="employer">{selected[1]}</h2>
              <div className="roleName">{selected[2]}</div>
              {responsibilities[selected[1]].map(([topic, description]) => (
                <div className="duty" key={topic}>
                  <h3>{topic}</h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
