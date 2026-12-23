import React from "react";
import { Cloud } from "lucide-react";

// Both sections share the same selection, keyboard and motion behavior.
export default function AreaTabs({ items, focus, choose, prefix, label }) {
  return (
    <div
      className="areaTabs"
      role="tablist"
      aria-label={label}
      style={{ "--active": focus }}
    >
      {items.map(([Icon, label], i) => (
        <button
          key={label}
          role="tab"
          id={prefix + "tab-" + i}
          aria-controls={prefix + "area-" + i}
          aria-selected={focus === i}
          tabIndex={focus === i ? 0 : -1}
          onClick={() => choose(i)}
          onKeyDown={(e) => {
            const next = {
              ArrowRight: (i + 1) % items.length,
              ArrowLeft: (i + items.length - 1) % items.length,
              Home: 0,
              End: items.length - 1,
            }[e.key];
            if (typeof next !== "number") return;
            e.preventDefault();
            choose(next);
            document
              .getElementById(prefix + "tab-" + next)
              .focus({ preventScroll: true });
          }}
        >
          <Icon aria-hidden="true" />
          {prefix ? (
            <>
              <span className="fullLabel">{label}</span>
              <span className="compactLabel">
                {["Systems", "Cloud", "Security"][i]}
              </span>
            </>
          ) : (
            label
          )}
        </button>
      ))}
    </div>
  );
}
