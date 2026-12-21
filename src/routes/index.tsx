
import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'

import Header from '#/components/header'
import Sidebar from '#/components/sidebar'
import Snapshot from '#/components/snapshot/index'

import { getSnapshots } from '#/api/controllers/controller'

export const Route = createFileRoute('/')({
    component: Home,
})

function Home() {
    const [selectedSnapshotId, setSelectedSnapshotId] =
        useState<number | null>(null)

    const [isNewSnapshot, setIsNewSnapshot] = useState(false)
    const [selectionVersion, setSelectionVersion] = useState(0)

    const {
        data: snapshots = [],
        isPending,
        isError,
    } = useQuery({
        queryKey: ['snapshot'],
        queryFn: () => getSnapshots(),
    })

    useEffect(() => {
        if (
            selectedSnapshotId === null &&
            snapshots.length > 0 &&
            !isNewSnapshot
        ) {
            setSelectedSnapshotId(snapshots[0].snapshot_id)
        }
    }, [snapshots, selectedSnapshotId, isNewSnapshot])

    const selectedSnapshot = snapshots.find(
        (snapshot) => snapshot.snapshot_id === selectedSnapshotId,
    )

    if (isPending) {
        return (
            <div className="min-h-screen bg-[#f7f7f7] p-4 text-sm text-[#555]">
                Loading snapshots...
            </div>
        )
    }

    if (isError) {
        return (
            <div className="min-h-screen bg-[#f7f7f7] p-4 text-sm text-red-600">
                Failed to load snapshots!
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#f7f7f7] p-3 sm:p-4 lg:flex lg:h-screen lg:min-h-0 lg:flex-col lg:overflow-hidden">
            <Header />

            <div className="flex flex-col gap-3 lg:min-h-0 lg:flex-1 lg:flex-row lg:overflow-hidden">
                <Sidebar
                    snapshots={snapshots}
                    selectedSnapshotId={selectedSnapshotId}
                    onSelectSnapshot={(id: number) => {
                        if (selectedSnapshotId !== id || isNewSnapshot) {
                            setSelectionVersion((version) => version + 1)
                        }
                        setSelectedSnapshotId(id)
                        setIsNewSnapshot(false)
                    }}
                    onNewSnapshot={() => {
                        if (!isNewSnapshot || selectedSnapshotId !== null) {
                            setSelectionVersion((version) => version + 1)
                        }
                        setIsNewSnapshot(true)
                        setSelectedSnapshotId(null)
                    }}
                />

                <Snapshot
                    data={isNewSnapshot ? undefined : selectedSnapshot}
                    isNewSnapshot={isNewSnapshot}
                    selectionVersion={selectionVersion}
                    onSnapshotSaved={(id: number) => {
                        setSelectedSnapshotId(id)
                        setIsNewSnapshot(false)
                    }}
                    onCancelNew={() => {
                        setIsNewSnapshot(false)
                        setSelectedSnapshotId(null)
                    }}
                />
            </div>
        </div>
    )
}
