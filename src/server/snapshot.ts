import { Snapshot } from "#/models/snapshot";
import { createServerFn } from "@tanstack/react-start";

export const getSnapshots =     createServerFn({
    method: 'GET'
})
.handler(async () => {
    const data = await Snapshot.findAll({
        attributes: ['snapshot_id','date_type', 'date', 'updated_at' ],
        order: [['id', 'ASC']]
    })

    return data.map(d => d.toJSON())
})