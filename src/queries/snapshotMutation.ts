import { createSnapshot, updateSnapshot } from "#/server/snapshot"
import { mutationOptions } from "@tanstack/react-query"

type SnapshotInput = {
    date_type: string
    date: string
    description: string
    quarter_flag: string
}

export const createSnapshotMutation = () =>
    mutationOptions({
        mutationFn: (data: SnapshotInput) =>
            createSnapshot({ data }),
    })

export const updateSnapshotMutation = () =>
    mutationOptions({
        mutationFn: (data: SnapshotInput & {
            snapshot_id: number
        }) => updateSnapshot({ data }),
    })