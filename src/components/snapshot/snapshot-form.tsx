import { Input } from '@/components/ui/input'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'

type SnapshotFormProps = {
    snapshotId?: number
    date: string
    dateType: string
    description: string
    quarterFlag: string
    isEditing: boolean
    setDate: (value: string) => void
    setDateType: (value: string) => void
    setDescription: (value: string) => void
    setQuarterFlag: (value: string) => void
}

const quarters = ['Q1', 'Q2', 'Q3', 'Q4']

function formatDateForDisplay(value: string) {
    const [year, month, day] = value.split('-')
    return `${Number(month)}/${Number(day)}/${year}`
}

export default function SnapshotForm({
    snapshotId,
    date,
    dateType,
    description,
    quarterFlag,
    isEditing,
    setDate,
    setDateType,
    setDescription,
    setQuarterFlag,
}: SnapshotFormProps) {
    return (
        <section className="min-h-[calc(100vh-155px)] min-w-0 rounded border border-[#e1e1e1] bg-white px-4 py-4 shadow-sm sm:px-6 lg:min-h-0 lg:flex-1">
            <div className="grid max-w-[900px] grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2">
                <div className="space-y-3">
                    <label className="block text-sm font-semibold text-[#444]">
                        snapshot_id
                    </label>
                    <p className="px-1 text-sm text-[#555]">
                        {snapshotId?.toString() ?? ''}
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
                        <p className="break-words px-1 text-sm text-[#52725a]">
                            {dateType}
                        </p>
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
                        <p className="break-words px-1 text-sm text-[#52725a]">
                            {description}
                        </p>
                    )}
                </div>

                <div className="space-y-3">
                    <label className="block text-sm font-semibold text-[#444]">
                        quarter_flag
                    </label>
                    {isEditing ? (
                        <Select
                            value={quarterFlag}
                            onValueChange={setQuarterFlag}
                        >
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
    )
}