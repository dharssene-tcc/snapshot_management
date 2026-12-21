import { Pencil } from 'lucide-react'
import { Button } from '@/components/ui/button'

type SnapshotHeaderProps = {
    title: string
    isEditing: boolean
    isSaving: boolean
    hasData: boolean
    onSave: () => void
    onCancel: () => void
    onEdit: () => void
}

export default function SnapshotHeader({
    title,
    isEditing,
    isSaving,
    hasData,
    onSave,
    onCancel,
    onEdit,
}: SnapshotHeaderProps) {
    return (
        <div className="flex min-h-12 shrink-0 items-center justify-between gap-3 rounded border border-[#e1e1e1] bg-white px-3 py-2 shadow-sm sm:px-6">
            <h2 className="min-w-0 flex-1 truncate text-sm font-semibold text-[#414141]">
                {title}
            </h2>

            <div className="flex shrink-0 gap-2">
                {isEditing ? (
                    <>
                        <Button
                            onClick={onSave}
                            disabled={isSaving}
                            className="bg-[#1686ce] text-white hover:bg-[#0877bd]"
                        >
                            {isSaving ? 'Saving...' : 'Save'}
                        </Button>

                        <Button
                            variant="outline"
                            onClick={onCancel}
                            disabled={isSaving}
                        >
                            Cancel
                        </Button>
                    </>
                ) : (
                    hasData && (
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={onEdit}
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
    )
}