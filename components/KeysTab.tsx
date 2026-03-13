"use client";

import { useState, useCallback } from "react";
import { KEY_GROUPS, KeySlot } from "@/lib/data";

function mask(v: string): string {
  if (!v) return "";
  if (v.length <= 10) return "•".repeat(v.length);
  return v.slice(0, 8) + " ···· " + v.slice(-4);
}

function KeyRow({
  slot,
  value,
  onSave,
  onDelete,
}: {
  slot: KeySlot;
  value: string;
  onSave: (id: string, val: string) => void;
  onDelete: (id: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);

  const handleEdit = () => {
    setDraft(value);
    setEditing(true);
  };

  const handleSave = () => {
    if (draft.trim()) onSave(slot.id, draft.trim());
    setEditing(false);
  };

  const handleCancel = () => setEditing(false);

  const handleCopy = useCallback(async () => {
    if (!value) return;
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  }, [value]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") handleCancel();
  };

  return (
    <div
      className={`flex items-center gap-2 px-3 py-2.5 bg-white dark:bg-neutral-900 border rounded-lg transition-all ${
        editing
          ? "border-blue-400 dark:border-blue-500 shadow-[0_0_0_3px_rgba(59,130,246,0.08)]"
          : "border-neutral-200 dark:border-neutral-800"
      }`}
    >
      <div className="text-xs font-medium text-neutral-800 dark:text-neutral-200 w-44 flex-shrink-0">
        {slot.label}
      </div>

      {editing ? (
        <>
          <input
            autoFocus
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={slot.hint}
            className="
              flex-1 text-[11px] font-mono px-2 py-1
              bg-neutral-50 dark:bg-neutral-800
              border border-neutral-200 dark:border-neutral-700
              rounded text-neutral-900 dark:text-neutral-100
              placeholder:text-neutral-400
              outline-none focus:border-blue-400 dark:focus:border-blue-500
            "
          />
          <button
            onClick={handleSave}
            className="text-[10px] font-medium px-2.5 py-1 rounded bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 hover:opacity-80 transition-opacity whitespace-nowrap flex-shrink-0"
          >
            Save
          </button>
          <button
            onClick={handleCancel}
            className="text-[10px] font-medium px-2.5 py-1 rounded border border-neutral-200 dark:border-neutral-700 text-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors whitespace-nowrap flex-shrink-0"
          >
            Cancel
          </button>
        </>
      ) : (
        <>
          <div
            onClick={handleCopy}
            className={`
              flex-1 text-[11px] font-mono px-2 py-1 rounded
              truncate transition-all cursor-pointer select-none
              ${value
                ? copied
                  ? "bg-green-50 dark:bg-green-950 text-green-600 dark:text-green-400 border border-green-200 dark:border-green-800"
                  : "bg-neutral-50 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400 border border-transparent hover:bg-green-50 dark:hover:bg-green-950 hover:text-green-600 dark:hover:text-green-400 hover:border-green-200 dark:hover:border-green-800"
                : "bg-neutral-50 dark:bg-neutral-800 text-neutral-300 dark:text-neutral-600 border border-transparent"
              }
            `}
            title={value ? "Click to copy" : undefined}
          >
            {value ? (copied ? "✓ Copied" : mask(value)) : "— not set —"}
          </div>

          <span
            className={`text-[10px] font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${
              value
                ? "bg-green-50 dark:bg-green-950 text-green-600 dark:text-green-400 border border-green-200 dark:border-green-800"
                : "bg-neutral-100 dark:bg-neutral-800 text-neutral-400 dark:text-neutral-500 border border-neutral-200 dark:border-neutral-700"
            }`}
          >
            {value ? "set" : "empty"}
          </span>

          <button
            onClick={handleEdit}
            className="text-[10px] font-medium px-2.5 py-1 rounded border border-neutral-200 dark:border-neutral-700 text-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors whitespace-nowrap flex-shrink-0"
          >
            {value ? "Edit" : "+ Add"}
          </button>

          {value && (
            <button
              onClick={() => onDelete(slot.id)}
              className="text-[10px] font-medium px-2 py-1 rounded text-red-400 hover:bg-red-50 dark:hover:bg-red-950 transition-colors flex-shrink-0"
            >
              Clear
            </button>
          )}
        </>
      )}
    </div>
  );
}

export function KeysTab() {
  const [keys, setKeys] = useState<Record<string, string>>({});

  const handleSave = (id: string, val: string) =>
    setKeys((prev) => ({ ...prev, [id]: val }));

  const handleDelete = (id: string) =>
    setKeys((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });

  return (
    <div>
      <div className="flex items-start gap-2.5 px-3 py-2.5 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 rounded-lg mb-5">
        <span className="text-sm flex-shrink-0 mt-px">🔒</span>
        <p className="text-[11px] text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Keys live in memory only — cleared when you close this tab. Click any set key to copy it instantly.
        </p>
      </div>

      {KEY_GROUPS.map((group) => (
        <div key={group.label} className="mb-5">
          <div className="flex items-center gap-2.5 mb-2">
            <span className="text-[10px] font-semibold tracking-widest uppercase text-neutral-400 dark:text-neutral-500">
              {group.label}
            </span>
            <div className="flex-1 h-px bg-neutral-200 dark:bg-neutral-800" />
          </div>

          <div className="flex flex-col gap-1">
            {group.slots.map((slot) => (
              <KeyRow
                key={slot.id}
                slot={slot}
                value={keys[slot.id] || ""}
                onSave={handleSave}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
