import { LINK_SECTIONS } from "@/lib/data";
import { LinkCard } from "./LinkCard";
import { SectionHeader } from "./SectionHeader";
import { StatusStrip } from "./StatusStrip";

export function LinksTab() {
  return (
    <div>
      <StatusStrip />
      {LINK_SECTIONS.map((section) => (
        <div key={section.title} className="mb-6">
          <SectionHeader title={section.title} />
          <div className="grid grid-cols-2 gap-1.5">
            {section.items.map((item) => (
              <LinkCard key={item.url} item={item} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
