import { ChevronRight, Plus, Search, X } from "lucide-react";
import { useRef } from "react";
import type { Data } from "#/utils/type";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

type SidebarProps = {
  data: Data[];
  selectedId: number | null;
  query: string;
  onQueryChange: (query: string) => void;
  onSelect: (id: number) => void;
  onCreate: () => void;
};

function Sidebar({
  data,
  selectedId,
  query,
  onQueryChange,
  onSelect,
  onCreate,
}: SidebarProps) {
  const searchRef = useRef<HTMLInputElement>(null);
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = data.filter((record) => {
    const searchable = [
      String(record.id).padStart(3, "0"),
      record.date_type,
      record.date,
      record.time,
      record.desc,
      record.quater_flag,
    ]
      .join(" ")
      .toLowerCase();
    return terms.every((term) => searchable.includes(term));
  });

  return (
    <aside
      aria-label="Snapshots"
      className="flex min-h-0 w-80 flex-col overflow-hidden rounded-lg border border-slate-200 bg-white"
    >
      <div className="shrink-0 border-b border-slate-200 px-4 py-3 sm:px-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-slate-900">Snapshots</h2>

          <Button
            type="button"
            onClick={onCreate}
            className="bg-[#2f72ae] px-3 text-white hover:bg-[#265f92]"
          >
            <Plus aria-hidden="true" />
            New
          </Button>
        </div>
        <search className="relative block">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-500"
          />

          <Input
            ref={searchRef}
            type="search"
            aria-label="Search"
            placeholder="Search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            className="h-9 bg-slate-50 pr-9 pl-9 [&::-webkit-search-cancel-button]:hidden"
          />

          {query && (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              aria-label="Clear search"
              onClick={() => {
                onQueryChange("");
                searchRef.current?.focus();
              }}
              className="absolute top-1/2 right-1.5 -translate-y-1/2 text-slate-500"
            >
              <X aria-hidden="true" />
            </Button>
          )}
        </search>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain">
        {matches.length === 0 && (
          <output className="block px-5 py-6 text-sm text-slate-600">
            {terms.length ? "No matching snapshots." : "No snapshots yet."}
          </output>
        )}
        {matches.map((record) => (
          <button
            key={record.id}
            type="button"
            aria-current={record.id === selectedId}
            onClick={() => onSelect(record.id)}
            className="group relative flex w-full items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 text-left transition-colors hover:bg-slate-50 focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#2f72ae] aria-[current=true]:bg-[#edf1f5] aria-[current=true]:before:absolute aria-[current=true]:before:inset-y-0 aria-[current=true]:before:left-0 aria-[current=true]:before:w-[3px] aria-[current=true]:before:bg-[#2f72ae] sm:px-5"
          >
            <span className="min-w-0">
              <span className="block text-base font-semibold text-slate-900">
                {String(record.id).padStart(3, "0")}
              </span>

              <span className="block truncate text-sm text-slate-700">
                {record.date_type}
              </span>

              <span className="mt-0.5 block text-xs text-slate-600">
                {record.date} {record.time}
              </span>
            </span>

            <ChevronRight
              aria-hidden="true"
              className="size-4 shrink-0 group-aria-[current=true]:text-[#2f72ae]"
            />
          </button>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;
