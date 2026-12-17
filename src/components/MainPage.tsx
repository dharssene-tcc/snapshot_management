import type { Data } from "../types/data";

import { Input } from "@/components/ui/input"
import * as React from "react"
import { format } from "date-fns"
import { ChevronDownIcon } from "lucide-react"
import { Pencil } from 'lucide-react';
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type MainPageProps = {
    data : Data[]
    selectedId: number
    onSave: (data: Data) => void
}
const quaters = ["Q1", "Q2", "Q3", "Q4"]

function MainPage({data, selectedId, onSave}: MainPageProps) {
    const selected = data.find(d => d.id === selectedId) ?? data[0]

    const parseCustomDate = (value: string) => {
        const [month, day, year] = value.split("/")
        return new Date(Number(year), Number(month) - 1, Number(day))
    }

    const [date, setDate] = React.useState<Date>(() =>
        selected.date ? parseCustomDate(selected.date) : new Date()
    )
    const [isEditing, setIsEditing] = React.useState(false)
    const [dateType, setDateType] = React.useState(selected.date_type)
    const [description, setDescription] = React.useState(selected.desc)
    const [quarter, setQuarter] = React.useState(selected.quater_flag || "Q1")
    const dateTypeRef = React.useRef<HTMLInputElement>(null)

    const handleEdit = () => {
        setIsEditing(true)
        window.requestAnimationFrame(() => dateTypeRef.current?.focus())
    }

    const handleCancel = () => {
        setDate(selected.date ? parseCustomDate(selected.date) : undefined)
        setDateType(selected.date_type)
        setDescription(selected.desc)
        setQuarter(selected.quater_flag || "Q1")
        setIsEditing(false)
    }

    const handleSubmit = () => {
        onSave({
            ...selected,
            date_type: dateType,
            date: date ? format(date, "M/d/yyyy") : selected.date,
            desc: description,
            quater_flag: quarter,
        })
        setIsEditing(false)
    }

    React.useEffect(() => {
        setDate(selected.date ? parseCustomDate(selected.date) : undefined)
        setDateType(selected.date_type)
        setDescription(selected.desc)
        setQuarter(selected.quater_flag || "Q1")
        setIsEditing(false)
    }, [selectedId, selected.date, selected.date_type, selected.desc, selected.quater_flag])

    return(
        <main className="h-[calc(100vh-60px)] flex-1 bg-[#fafafa]">
            <div className="h-[54px] border-b border-slate-200 bg-white px-[32px] flex items-center justify-between">
                <p className="w-[260px] text-[16px] font-medium text-[#5d6470]">{selected.id}</p>
                {isEditing ? (
                    <div className="flex items-center gap-3">
                        <button type="button" onClick={handleCancel} className="text-[13px] font-medium text-[#60646e]">Cancel</button>
                        <button type="button" onClick={handleSubmit} className="rounded-[3px] bg-[#2f72ae] px-4 py-[5px] text-[13px] font-medium text-white">Submit</button>
                    </div>
                ) : (
                    <button type="button" onClick={handleEdit} aria-label="Edit snapshot" className="text-sky-600">
                        <Pencil className="size-[20px] stroke-[1.7]" />
                    </button>
                )}
            </div>
            <div className="px-[30px] pt-[9px]">
                <div className="min-h-[436px] border border-slate-200 bg-white px-[30px] pt-[25px] pb-[28px]">
                    <div className="grid grid-cols-2 gap-x-[56px] gap-y-[24px]">
                        <div>
                            <p className="text-[13px] font-semibold leading-[18px] text-[#666b76]">snapshot_id</p>
                            <Input key={selected.id} defaultValue={String(selected.id)} readOnly className="mt-[7px] h-[26px] border-0 rounded-none bg-transparent px-0 text-[13px] text-[#30343b] shadow-none" />
                        </div>
                        <div>
                            <p className="text-[13px] font-semibold leading-[18px] text-[#666b76]">snapshot_date_type</p>
                            <Input ref={dateTypeRef} key={selected.id} value={dateType} onChange={event => setDateType(event.target.value)} readOnly={!isEditing} className="mt-[7px] h-[26px] border-0 rounded-none bg-transparent px-0 text-[13px] text-[#30343b] shadow-none focus-visible:ring-0" />
                        </div>
                        <div>
                            <p className="text-[13px] font-semibold leading-[18px] text-[#666b76]">snapshot_date_value</p>
                            <Popover key={selected.id}>
                                <PopoverTrigger
                                    render={
                                        <Button
                                            variant={"ghost"}
                                            disabled={!isEditing}
                                            data-empty={!date}
                                            className="mt-[6px] h-[26px] w-full justify-start rounded-none px-0 text-[13px] font-normal text-[#30343b] shadow-none hover:bg-transparent"
                                        >
                                            <span>{date ? format(date, "M/d/yyyy") : selected.date}</span>
                                            <ChevronDownIcon className="ml-auto text-sky-600" data-icon="inline-end" />
                                        </Button>
                                    }
                                />
                                <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar mode="single" selected={date} onSelect={setDate} defaultMonth={date} />
                                </PopoverContent>
                            </Popover>
                        </div>
                        <div>
                            <p className="text-[13px] font-semibold leading-[18px] text-[#666b76]">snapshot_description</p>
                            <Input key={selected.id} value={description} onChange={event => setDescription(event.target.value)} readOnly={!isEditing} className="mt-[7px] h-[26px] border-0 rounded-none bg-transparent px-0 text-[13px] text-[#30343b] shadow-none focus-visible:ring-0" />
                        </div>
                        <div>
                            <p className="text-[13px] font-semibold leading-[18px] text-[#666b76]">quater_flag</p>
                            <Select key={selected.id} value={quarter} onValueChange={setQuarter} disabled={!isEditing}>
                                <SelectTrigger className="mt-[7px] h-[26px] w-full max-w-[280px] rounded-none border-0 px-0 text-[13px] text-[#30343b] shadow-none">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectLabel>Quater Flags</SelectLabel>
                                        {quaters.map((quater) => (
                                            <SelectItem key={quater} value={quater}>{quater}</SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default MainPage