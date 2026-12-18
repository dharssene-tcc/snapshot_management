
import { Snapshot } from "#/models/snapshot"
import { createServerFn } from "@tanstack/react-start"

export const getSnapshots = createServerFn({
    method: "GET",
}).handler(async () => {
    const data = await Snapshot.findAll({
        attributes: [
            "snapshot_id",
            "date_type",
            "date",
            "description",
            "quarter_flag",
            "updated_at",
        ],
        order: [["snapshot_id", "ASC"]],
    })

    return data.map((d) => d.toJSON())
})

const snapshotValidator = (data: {
    date_type: string
    date: string
    description: string
    quarter_flag: string
}) => data

export const createSnapshot = createServerFn({
    method: "POST",
})
    .validator(snapshotValidator)
    .handler(async ({ data }) => {
        const snapshot = await Snapshot.create(data)
        return snapshot.toJSON()
    })

export const updateSnapshot = createServerFn({
    method: "POST",
})
    .validator((data: {
        snapshot_id: number
        date_type: string
        date: string
        description: string
        quarter_flag: string
    }) => data)
    .handler(async ({ data }) => {
        const { snapshot_id, ...values } = data

        const [updatedCount] = await Snapshot.update(values, {
            where: { snapshot_id },
        })

        if (updatedCount === 0) {
            throw new Error("Snapshot not found!")
        }

        const updated = await Snapshot.findByPk(snapshot_id)

        return updated?.toJSON()
    })
