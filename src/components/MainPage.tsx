import type { Data } from '#/types/data'

import { useEffect, useState } from 'react'
import { Pencil } from 'lucide-react'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

import { useMutation, useQueryClient } from '@tanstack/react-query'

import {
  createSnapshotMutation,
  updateSnapshotMutation,
} from '#/queries/snapshotMutation'

type MainPageProps = {
  data: Data | undefined
  isNewSnapshot: boolean
  onSnapshotSaved: (id: number) => void
  onCancelNew: () => void
}

const quarters = ['Q1', 'Q2', 'Q3', 'Q4']

function formatDateForDisplay(value: string) {
  const [year, month, day] = value.split('-')

  return `${Number(month)}/${Number(day)}/${year}`
}

function MainPage({
  data,
  isNewSnapshot,
  onSnapshotSaved,
  onCancelNew,
}: MainPageProps) {
  const queryClient = useQueryClient()

  const [date, setDate] = useState('')
  const [dateType, setDateType] = useState('')
  const [description, setDescription] = useState('')
  const [quarterFlag, setQuarterFlag] = useState('')
  const [isEditing, setIsEditing] = useState(false)

  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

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
    ...createSnapshotMutation(),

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
    ...updateSnapshotMutation(),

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

  const isSaving = createMutation.isPending || updateMutation.isPending

  const handleSave = () => {
    setSuccessMessage('')
    setErrorMessage('')

    if (!date || !dateType.trim() || !description.trim() || !quarterFlag) {
      setErrorMessage('Please fill all fields!')
      return
    }

    const values = {
      date_type: dateType.trim(),
      date: date,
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

  return (
    <main className="min-w-0 flex-1 space-y-3 lg:flex lg:min-h-0 lg:flex-col lg:gap-3 lg:overflow-hidden lg:space-y-0">
      <div className="flex h-12 shrink-0 items-center justify-between rounded border border-[#e1e1e1] bg-white px-6 shadow-sm">
        <h2 className="text-sm font-semibold text-[#414141]">
          {isNewSnapshot
            ? 'New Snapshot'
            : data
              ? `Snapshot ${data.snapshot_id}`
              : 'Select a snapshot'}
        </h2>

        <div className="flex gap-2">
          {isEditing ? (
            <>
              <Button
                onClick={handleSave}
                disabled={isSaving}
                className="bg-[#1686ce] text-white hover:bg-[#0877bd]"
              >
                {isSaving ? 'Saving...' : 'Save'}
              </Button>

              <Button
                variant="outline"
                onClick={handleCancel}
                disabled={isSaving}
              >
                Cancel
              </Button>
            </>
          ) : (
            data && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  setIsEditing(true)
                  setSuccessMessage('')
                  setErrorMessage('')
                }}
                aria-label="Edit snapshot"
                title="Edit snapshot"
                className="text-[#1686ce] hover:bg-[#f4f8fa]"
              >
                <Pencil className="h-5 w-5" />
              </Button>
            )
          )}
        </div>
      </div>

      {(successMessage || errorMessage) && (
        <div className="rounded border border-[#e1e1e1] bg-white px-6 py-3">
          {successMessage && (
            <p className="text-sm text-green-700">{successMessage}</p>
          )}
          {errorMessage && (
            <p className="text-sm text-red-600">{errorMessage}</p>
          )}
        </div>
      )}

      <section className="min-h-[calc(100vh-155px)] rounded border border-[#e1e1e1] bg-white px-6 py-4 shadow-sm lg:min-h-0 lg:flex-1">
        <div className="grid max-w-[900px] grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2">
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-[#444]">
              snapshot_id
            </label>
            <p className="px-1 text-sm text-[#555]">
              {data?.snapshot_id?.toString() ?? ''}
            </p>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-semibold text-[#444]">
              snapshot_date_type
            </label>
            {isEditing ? (
              <Input
                placeholder="Enter date type"
                value={dateType}
                onChange={(e) => setDateType(e.target.value)}
                className="h-9 rounded-none border-0 bg-[#f3f3f3] shadow-none"
              />
            ) : (
              <p className="px-1 text-sm text-[#52725a]">{dateType}</p>
            )}
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-semibold text-[#444]">
              snapshot_date_value
            </label>
            {isEditing ? (
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="h-9 w-full rounded-none border-0 bg-[#f3f3f3] px-2 text-sm text-[#555] outline-none focus:ring-2 focus:ring-[#1686ce]"
              />
            ) : (
              <p className="min-h-9 bg-[#f3f3f3] px-2 py-2 text-sm text-[#555]">
                {date ? formatDateForDisplay(date) : ''}
              </p>
            )}
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-semibold text-[#444]">
              snapshot_description
            </label>
            {isEditing ? (
              <Input
                placeholder="Enter description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="h-9 rounded-none border-0 bg-[#f3f3f3] shadow-none"
              />
            ) : (
              <p className="px-1 text-sm text-[#52725a]">{description}</p>
            )}
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-semibold text-[#444]">
              quarter_flag
            </label>
            {isEditing ? (
              <Select value={quarterFlag} onValueChange={setQuarterFlag}>
                <SelectTrigger className="h-9 w-full rounded-none border-0 bg-[#f3f3f3] shadow-none">
                  <SelectValue placeholder="Select Quarter" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Quarter Flags</SelectLabel>
                    {quarters.map((quarter) => (
                      <SelectItem key={quarter} value={quarter}>
                        {quarter}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            ) : (
              <p className="min-h-9 bg-[#f3f3f3] px-2 py-2 text-sm text-[#555]">
                {quarterFlag}
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}

export default MainPage
