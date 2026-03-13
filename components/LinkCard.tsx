import { LinkItem } from "@/lib/data";

const iconStyles: Record<LinkItem["iconStyle"], string> = {
  green:   "bg-green-50  border border-green-200  dark:bg-green-950  dark:border-green-900",
  blue:    "bg-blue-50   border border-blue-200   dark:bg-blue-950   dark:border-blue-900",
  purple:  "bg-purple-50 border border-purple-200 dark:bg-purple-950 dark:border-purple-900",
  amber:   "bg-amber-50  border border-amber-200  dark:bg-amber-950  dark:border-amber-900",
  neutral: "bg-neutral-100 border border-neutral-200 dark:bg-neutral-800 dark:border-neutral-700",
};

export function LinkCard({ item }: { item: LinkItem }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="
        group flex items-center gap-2.5 px-3 py-2.5
        bg-white dark:bg-neutral-900
        border border-neutral-200 dark:border-neutral-800
        rounded-lg
        hover:border-neutral-300 dark:hover:border-neutral-700
        hover:-translate-y-px hover:shadow-sm
        active:translate-y-0 active:shadow-none
        transition-all duration-100
        no-underline
      "
    >
      <div className={`w-7 h-7 rounded-md flex items-center justify-center text-sm flex-shrink-0 ${iconStyles[item.iconStyle]}`}>
        {item.icon}
      </div>

      <div className="flex-1 min-w-0">
        <div className="text-xs font-medium text-neutral-900 dark:text-neutral-100 truncate leading-snug">
          {item.label}
        </div>
        <div className="text-[10px] text-neutral-400 dark:text-neutral-500 font-mono truncate mt-0.5">
          {item.tag}
        </div>
      </div>

      <span className="text-[11px] text-neutral-300 dark:text-neutral-600 group-hover:text-neutral-500 dark:group-hover:text-neutral-400 transition-colors flex-shrink-0">
        ↗
      </span>
    </a>
  );
}
