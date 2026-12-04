import { useState } from "react";
import type { Copy } from "../content";
import { StartupBody } from "./Startup";
import { TenureBody } from "./Tenure";

/** Current role and previous role in one chapter, behind a switch, so the page does not carry both at full height. */
export function Experience({ t }: { t: Copy }) {
  const [tab, setTab] = useState<"now" | "past">("now");
  const tabs = [
    { id: "now", label: t.experienceNow },
    { id: "past", label: t.experiencePast },
  ] as const;

  return (
    <section className="section dark" id="startup" aria-labelledby="experience-title">
      <div className="wrap">
        <div className="exp-head">
          <h2 className="display" id="experience-title">
            {t.experienceTitle}
          </h2>
          <div className="cat-tabs plain" role="tablist" aria-label={t.experienceTitle}>
            {tabs.map((x) => (
              <button
                key={x.id}
                type="button"
                role="tab"
                id={`exp-tab-${x.id}`}
                aria-selected={tab === x.id}
                aria-controls="exp-panel"
                className="cat-tab"
                onClick={() => setTab(x.id)}
              >
                {x.label}
              </button>
            ))}
          </div>
        </div>
        <div role="tabpanel" id="exp-panel" aria-labelledby={`exp-tab-${tab}`}>
          {tab === "now" ? <StartupBody t={t} /> : <TenureBody t={t} />}
        </div>
      </div>
    </section>
  );
}
