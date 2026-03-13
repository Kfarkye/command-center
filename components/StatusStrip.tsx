import { STATUS_ITEMS } from "@/lib/data";

export function StatusStrip() {
  return (
    <div className="grid grid-cols-4 gap-1.5 mb-6">
      {STATUS_ITEMS.map((item) => (
        <div
          key={item.label}
          className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg px-3 py-2.5"
        >
          <div className="text-[10px] text-neutral-400 dark:text-neutral-500 mb-1.5 font-medium tracking-wide">
            {item.label}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="dot-live" />
            <span className="text-[13px] font-semibold font-mono text-neutral-900 dark:text-neutral-100 leading-none">
              Live
            </span>
          </div>
          <div className="text-[10px] text-neutral-400 dark:text-neutral-500 font-mono mt-1">
            {item.sub}
          </div>
        </div>
      ))}
    </div>
  );
}
