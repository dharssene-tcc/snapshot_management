import type { Data } from '#/utils/type'

import { useEffect, useRef, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import {
    createSnapshot,
    updateSnapshot,
} from '#/api/controllers/controller'

import SnapshotHeader from './snapshot-header'
import SnapshotForm from './snapshot-form'

type SnapshotProps = {
    data: Data | undefined
    isNewSnapshot: boolean
    selectionVersion: number
    onSnapshotSaved: (id: number) => void
    onCancelNew: () => void
}

export default function Snapshot({
    data,
    isNewSnapshot,
    selectionVersion,
    onSnapshotSaved,
    onCancelNew,
}: SnapshotProps) {
    const queryClient = useQueryClient()

    const [date, setDate] = useState('')
    const [dateType, setDateType] = useState('')
    const [description, setDescription] = useState('')
    const [quarterFlag, setQuarterFlag] = useState('')
    const [isEditing, setIsEditing] = useState(false)

    const [successMessage, setSuccessMessage] = useState('')
    const [errorMessage, setErrorMessage] = useState('')
    const previousSelectionVersion = useRef(selectionVersion)

    useEffect(() => {
        if (previousSelectionVersion.current === selectionVersion) {
            return
        }

        previousSelectionVersion.current = selectionVersion
        setSuccessMessage('')
        setErrorMessage('')
    }, [selectionVersion])

    useEffect(() => {
        if (isNewSnapshot) {
            setDateType('')
            setDescription('')
            setQuarterFlag('')
            setDate('')
            setIsEditing(true)
        } else if (data) {
            setDateType(data.date_type ?? '')
            setDescription(data.description ?? '')
            setQuarterFlag(data.quarter_flag ?? '')
            setDate(data.date ? data.date.slice(0, 10) : '')
            setIsEditing(false)
        } else {
            setDateType('')
            setDescription('')
            setQuarterFlag('')
            setDate('')
            setIsEditing(false)
        }
    }, [data, isNewSnapshot])

    const createMutation = useMutation({
        mutationFn: (values: {
            date_type: string
            date: string
            description: string
            quarter_flag: string
        }) => createSnapshot({ data: values }),

        onSuccess: async (created) => {
            await queryClient.invalidateQueries({
                queryKey: ['snapshot'],
            })

            setSuccessMessage('Snapshot successfully created!')
            setErrorMessage('')

            onSnapshotSaved(created.snapshot_id)
        },

        onError: () => {
            setErrorMessage('Failed to create snapshot!')
            setSuccessMessage('')
        },
    })

    const updateMutation = useMutation({
        mutationFn: (values: {
            snapshot_id: number
            date_type: string
            date: string
            description: string
            quarter_flag: string
        }) => updateSnapshot({ data: values }),

        onSuccess: async (updated) => {
            await queryClient.invalidateQueries({
                queryKey: ['snapshot'],
            })

            setSuccessMessage('Snapshot successfully updated!')
            setErrorMessage('')

            if (updated) {
                onSnapshotSaved(updated.snapshot_id)
            }
        },

        onError: () => {
            setErrorMessage('Failed to update snapshot!')
            setSuccessMessage('')
        },
    })

    const isSaving =
        createMutation.isPending || updateMutation.isPending

    const handleSave = () => {
        setSuccessMessage('')
        setErrorMessage('')

        if (
            !date ||
            !dateType.trim() ||
            !description.trim() ||
            !quarterFlag
        ) {
            setErrorMessage('Please fill all fields!')
            return
        }

        const values = {
            date_type: dateType.trim(),
            date,
            description: description.trim(),
            quarter_flag: quarterFlag,
        }

        if (isNewSnapshot) {
            createMutation.mutate(values)
        } else if (data) {
            updateMutation.mutate({
                snapshot_id: data.snapshot_id,
                ...values,
            })
        }
    }

    const handleCancel = () => {
        setSuccessMessage('')
        setErrorMessage('')

        if (isNewSnapshot) {
            onCancelNew()
            return
        }

        if (data) {
            setDateType(data.date_type ?? '')
            setDescription(data.description ?? '')
            setQuarterFlag(data.quarter_flag ?? '')
            setDate(data.date ? data.date.slice(0, 10) : '')
        }

        setIsEditing(false)
    }

    const title = isNewSnapshot
        ? 'New Snapshot'
        : data
          ? `Snapshot ${data.snapshot_id}`
          : 'Select a snapshot'

    return (
        <main className="min-w-0 flex-1 space-y-3 lg:flex lg:min-h-0 lg:flex-col lg:gap-3 lg:overflow-hidden lg:space-y-0">
            <SnapshotHeader
                title={title}
                isEditing={isEditing}
                isSaving={isSaving}
                hasData={Boolean(data)}
                onSave={handleSave}
                onCancel={handleCancel}
                onEdit={() => {
                    setIsEditing(true)
                    setSuccessMessage('')
                    setErrorMessage('')
                }}
            />

            {(successMessage || errorMessage) && (
                <div className="rounded border border-[#e1e1e1] bg-white px-6 py-3">
                    {successMessage && (
                        <p className="text-sm text-green-700">
                            {successMessage}
                        </p>
                    )}
                    {errorMessage && (
                        <p className="text-sm text-red-600">
                            {errorMessage}
                        </p>
                    )}
                </div>
            )}

            <SnapshotForm
                snapshotId={data?.snapshot_id}
                date={date}
                dateType={dateType}
                description={description}
                quarterFlag={quarterFlag}
                isEditing={isEditing}
                setDate={setDate}
                setDateType={setDateType}
                setDescription={setDescription}
                setQuarterFlag={setQuarterFlag}
            />
        </main>
    )
}