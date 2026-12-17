import { Input } from "@/components/ui/input"
import { ChevronRight, Plus, Search } from 'lucide-react';

import type { Data } from "../types/data";


type SidebarProps = {
    data : Data[]
    selectedId: number
    onSelect: (id: number) => void
}

function Sidebar({data, selectedId, onSelect}: SidebarProps) {
    return(
        <aside className="h-[calc(100vh-60px)] w-[380px] shrink-0 border-r border-slate-200 bg-white">
            <div className="h-[88px] border-b border-slate-200 px-6">
                <div className="h-[78px] flex items-center justify-between">
                    <div className="flex items-center gap-2 text-[14px] font-medium text-sky-700">
                        <Plus className="size-[19px] stroke-[1.7]" />
                        <span>New</span>
                    </div>
                    <Search className="size-[21px] text-sky-500 stroke-[1.8]" />
                </div>
            </div>
            <div className="h-[calc(100%-88px)] overflow-y-auto">
                {data.map(d => (
                    <button
                        key={d.id}
                        type="button"
                        onClick={() => onSelect(d.id)}
                        className={`relative h-[90px] w-full border-b border-slate-200 px-4 py-[14px] text-left ${
                            d.id === selectedId ? "bg-[#edf1f5]" : "bg-white"
                        }`}
                    >
                        {d.id === selectedId && (
                            <span className="absolute left-0 top-0 h-[74px] w-[3px] bg-[#2f72ae]" />
                        )}
                        <div className="flex items-center justify-between">
                            <p className="text-[16px] font-semibold leading-[20px] text-[#30343b]">{d.id.toString().padStart(3, "0")}</p>
                        </div>
                        <p className="mt-[4px] text-[13px] leading-[16px] text-[#60646e]">{d.date_type}</p>
                        <div className="mt-[3px] flex items-center justify-between">
                            <p className="text-[13px] leading-[16px] text-[#60646e]">{d.date} {d.time}</p>
                            <ChevronRight className="size-[18px] text-[#bec3d1] stroke-[1.7]" />
                        </div>
                    </button>
                ))}
            </div>
        </aside>
    )
}

export default Sidebar