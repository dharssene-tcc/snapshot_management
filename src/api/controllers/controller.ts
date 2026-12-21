import { createServerFn } from "@tanstack/react-start";

import {
    getSnapshotsService,
    createSnapshotService,
    updateSnapshotService,
} from "../services/service";

export const getSnapshots = createServerFn({
    method: "GET",
}).handler(async () => {
    return await getSnapshotsService();
});

export const createSnapshot = createServerFn({
    method: "POST",
})
    .validator((data: {
        date_type: string;
        date: string;
        description: string;
        quarter_flag: string;
    }) => data)
    .handler(async ({ data }) => {
        return await createSnapshotService(data);
    });

export const updateSnapshot = createServerFn({
    method: "POST",
})
    .validator((data: {
        snapshot_id: number;
        date_type: string;
        date: string;
        description: string;
        quarter_flag: string;
    }) => data)
    .handler(async ({ data }) => {
        return await updateSnapshotService(data);
    });