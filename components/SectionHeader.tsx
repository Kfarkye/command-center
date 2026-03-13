export function SectionHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2.5 mb-2.5">
      <span className="text-[10px] font-semibold tracking-widest uppercase text-neutral-400 dark:text-neutral-500 px-2.5 py-1 bg-neutral-100 dark:bg-neutral-800 rounded-full border border-neutral-200 dark:border-neutral-700 whitespace-nowrap">
        {title}
      </span>
      <div className="flex-1 h-px bg-neutral-200 dark:bg-neutral-800" />
    </div>
  );
}
