import { createFileRoute } from "@tanstack/react-router";
import { format } from "date-fns";
import { useState } from "react";
import Header from "#/components/header";
import Sidebar from "#/components/sidebar";
import SnapshotPage from "#/components/snapshot";
import type { Data } from "#/utils/type";

export const Route = createFileRoute("/")({ component: Home });

const initialSnapshots: Data[] = [
  {
    id: 24,
    date_type: "S&OP Cycle 09",
    date: "9/17/2026",
    desc: "Weekly commercial snapshot",
    quater_flag: "Q1",
    time: "3:30 AM",
  },
  {
    id: 2508,
    date_type: "juin",
    date: "5/31/2027",
    desc: "Landing Mensuel",
    quater_flag: "Q3",
    time: "3:30 AM",
  },
  {
    id: 2509,
    date_type: "octobre",
    date: "10/11/2027",
    desc: "Monthly demand forecast",
    quater_flag: "Q2",
    time: "3:30 AM",
  },
  {
    id: 2510,
    date_type: "novembre",
    date: "11/11/2026",
    desc: "Regional sales review",
    quater_flag: "Q4",
    time: "4:30 AM",
  },
  {
    id: 2511,
    date_type: "decembre",
    date: "12/15/2026",
    desc: "Year-end inventory snapshot",
    quater_flag: "Q1",
    time: "3:30 AM",
  },
  {
    id: 2519,
    date_type: "octobre",
    date: "10/11/2027",
    desc: "Monthly demand forecast",
    quater_flag: "Q2",
    time: "3:30 AM",
  },
  {
    id: 2520,
    date_type: "novembre",
    date: "11/11/2026",
    desc: "Regional sales review",
    quater_flag: "Q4",
    time: "4:30 AM",
  },
  {
    id: 2531,
    date_type: "decembre",
    date: "12/15/2026",
    desc: "Year-end inventory snapshot",
    quater_flag: "Q1",
    time: "3:30 AM",
  },
];

function Home() {
  const [selectedId, setSelectedId] = useState<number | null>(2508);
  const [data, setData] = useState(initialSnapshots);
  const [nextId, setNextId] = useState(
    () => Math.max(...initialSnapshots.map((record) => record.id)) + 1,
  );
  const [query, setQuery] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const selected = data.find((record) => record.id === selectedId) ?? data[0];

  const saveRecord = (snapshot: Data) => {
    if (isCreating) {
      const created = { ...snapshot, time: format(new Date(), "h:mm a") };
      setData((records) => [created, ...records]);
      setNextId((id) => id + 1);
      setSelectedId(created.id);
      setQuery("");
      setIsCreating(false);
      return;
    }

    setData((records) =>
      records.map((record) => (record.id === snapshot.id ? snapshot : record)),
    );
  };

  const deleteRecord = (id: number) => {
    const index = data.findIndex((record) => record.id === id);
    if (index === -1) return;

    setData((records) => records.filter((record) => record.id !== id));
    setSelectedId(data[index + 1]?.id ?? data[index - 1]?.id ?? null);
  };

  const snapshot = isCreating
    ? {
        id: nextId,
        date_type: "",
        date: "",
        desc: "",
        quater_flag: "Q1",
        time: "",
      }
    : selected;

  return (
    <div className="grid h-dvh grid-rows-[auto_minmax(0,1fr)]">
                  <Header />         
      <div className="flex flex-row min-h-0 p-2">
                     
        <Sidebar
          data={data}
          selectedId={isCreating ? null : (selected?.id ?? null)}
          query={query}
          onQueryChange={setQuery}
          onSelect={(id) => {
            setSelectedId(id);
            setIsCreating(false);
          }}
          onCreate={() => setIsCreating(true)}
        />
                     
        {snapshot ? (
          <SnapshotPage
            key={isCreating ? "new" : snapshot.id}
            selected={snapshot}
            onSave={saveRecord}
            onDelete={deleteRecord}
            onCancelCreate={isCreating ? () => setIsCreating(false) : undefined}
          />
        ) : (
          <main className="flex-1 bg-slate-50 p-6 text-sm text-slate-600">
           Use New to create a snapshot.    
          </main>
        )}
                 
      </div>
           
    </div>
  );
}
