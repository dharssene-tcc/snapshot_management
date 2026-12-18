import { useEffect, useMemo, useState } from "react"
import type { Data } from "#/types/data"
import { Input } from "@/components/ui/input"
import { Search, Plus } from "lucide-react"

type SidebarProps = {
    snapshots: Data[]
    selectedSnapshotId: number | null
    onSelectSnapshot: (id: number) => void
    onNewSnapshot: () => void
}

function formatUpdatedAt(value?: string) {
    if (!value) return ""

    const date = new Date(value)

    if (Number.isNaN(date.getTime())) return ""

    return new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Kolkata",
    }).format(date)
}

function Sidebar({
    snapshots,
    selectedSnapshotId,
    onSelectSnapshot,
    onNewSnapshot,
}: SidebarProps) {

    const [searchTerm, setSearchTerm] = useState("")

    const [debouncedSearch, setDebouncedSearch] = useState("")

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchTerm.trim())
        }, 500)

        return () => clearTimeout(timer)
    }, [searchTerm])

    // 4. Filter snapshots based on snapshot_id
    const filteredSnapshots = useMemo(() => {
        if (!debouncedSearch) {
            return snapshots
        }

        return snapshots.filter((snapshot) =>
            String(snapshot.snapshot_id).includes(debouncedSearch)
        )
    }, [snapshots, debouncedSearch])

    return (
        <div className="max-h-[45vh] min-h-0 w-72 shrink-0 overflow-y-auto border-r p-4 lg:h-full lg:max-h-none">

            <div className="flex items-center gap-2 mb-6">
                <Input
                    placeholder="Search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Search className="h-5 w-5" />
            </div>

            <div
                className="flex items-center gap-2 cursor-pointer mb-4"
                onClick={onNewSnapshot}
            >
                <Plus className="h-5 w-5" />
                <p>New</p>
            </div>

            <div className="space-y-2">
                {filteredSnapshots.length > 0 ? (
                    filteredSnapshots.map((snapshot) => (
                        <div
                            key={snapshot.snapshot_id}
                            onClick={() =>
                                onSelectSnapshot(snapshot.snapshot_id)
                            }
                            className={`cursor-pointer rounded-md border p-3 ${
                                selectedSnapshotId === snapshot.snapshot_id
                                    ? "bg-gray-200"
                                    : "hover:bg-gray-100"
                            }`}
                        >
                            <p className="font-medium">
                                {snapshot.snapshot_id}
                            </p>

                            <p className="text-sm text-gray-600">
                                {snapshot.date_type}
                            </p>

                            <p className="text-xs text-gray-500">
                                {formatUpdatedAt(snapshot.updated_at)}
                            </p>
                        </div>
                    ))
                ) : (
                    <p className="text-sm text-gray-500 text-center py-4">
                        No snapshots found
                    </p>
                )}
            </div>
        </div>
    )
}

export default Sidebar