"use client";

import { useState } from "react";
import { LinksTab } from "./LinksTab";
import { KeysTab } from "./KeysTab";

type Tab = "links" | "keys";

export function CommandCenter() {
  const [tab, setTab] = useState<Tab>("links");

  return (
    <div className="max-w-[740px] mx-auto px-6 py-8 pb-16">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <span className="dot-live" />
          <span className="text-[13px] font-semibold text-neutral-900 dark:text-neutral-100 tracking-tight">
            Command Center
          </span>
          <span className="text-xs text-neutral-400 dark:text-neutral-500 ml-0.5">
            — Kofi / The Drip
          </span>
        </div>

        <div className="flex gap-0.5 bg-neutral-100 dark:bg-neutral-800 rounded-[10px] p-[3px] border border-neutral-200 dark:border-neutral-700">
          {(["links", "keys"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`
                text-xs font-medium px-4 py-1.5 rounded-[7px] transition-all capitalize
                ${tab === t
                  ? "bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 shadow-sm"
                  : "text-neutral-400 dark:text-neutral-500 hover:text-neutral-600 dark:hover:text-neutral-400"
                }
              `}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {tab === "links" ? <LinksTab /> : <KeysTab />}
    </div>
  );
}
