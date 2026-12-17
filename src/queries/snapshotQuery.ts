import { getSnapshots } from "#/server/snapshot"
import { queryOptions } from "@tanstack/react-query"

export const snapshotQuery = () =>
    queryOptions({
        queryKey: ['snapshot'],
        queryFn: () => getSnapshots(),
    })