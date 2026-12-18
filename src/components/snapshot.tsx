import { AlertDialog } from "@base-ui/react/alert-dialog";
import { format, isValid, parse } from "date-fns";
import { CalendarDays, Pencil, Trash2 } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";
import type { Data } from "#/utils/type";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { Input } from "./ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

type SnapshotPageProps = {
  selected: Data;
  onSave: (data: Data) => void;
  onDelete: (id: number) => void;
  onCancelCreate?: () => void;
};

const quarters = ["Q1", "Q2", "Q3", "Q4"];
const dateFormat = "M/d/yyyy";
const labelClass = "block text-sm font-medium text-slate-700";
const fieldClass =
  "mt-2 h-9 w-full rounded-md border-slate-300 text-sm text-slate-900";
const primaryButtonClass = "bg-[#2f72ae] px-4 text-white hover:bg-[#265f92]";

function SnapshotPage({
  selected,
  onSave,
  onDelete,
  onCancelCreate,
}: SnapshotPageProps) {
  const isCreating = onCancelCreate !== undefined;
  const [draft, setDraft] = useState<Data | null>(isCreating ? selected : null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const dateTypeRef = useRef<HTMLInputElement>(null);
  const dateButtonRef = useRef<HTMLButtonElement>(null);
  const snapshot = draft ?? selected;
  const isEditing = draft !== null;
  const parsedDate = parse(snapshot.date, dateFormat, new Date(2000, 0, 1));
  const date = isValid(parsedDate) ? parsedDate : undefined;
  const dateTypeError =
    isCreating && hasSubmitted && !snapshot.date_type.trim();
  const dateError = isCreating && hasSubmitted && !date;

  useEffect(() => {
    if (isEditing) dateTypeRef.current?.focus();
  }, [isEditing]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft) return;

    const dateType = draft.date_type.trim();
    if (isCreating && (!dateType || !date)) {
      setHasSubmitted(true);
      if (!dateType) dateTypeRef.current?.focus();
      else dateButtonRef.current?.focus();
      return;
    }

    onSave({
      ...draft,
      date_type: isCreating ? dateType : draft.date_type,
      date: date ? format(date, dateFormat) : selected.date,
    });
    setDraft(null);
    setCalendarOpen(false);
  };

  return (
    <main className="min-h-0 min-w-0 flex-1 bg-slate-50 overflow-y-auto">
               
      <form
        noValidate
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 px-4"
      >
                     
        <div className="flex flex-wrap items-center justify-between gap-4 border border-slate-200 bg-white p-4 rounded-sm">
                           
          <h1 className="text-base font-semibold text-slate-900">
                                 
            {isCreating ? "New snapshot" : `${selected.id}`}                 
          </h1>
                           
          {isEditing ? (
            <div className="flex items-center gap-2">
                                       
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  if (onCancelCreate) onCancelCreate();
                  else {
                    setDraft(null);
                    setCalendarOpen(false);
                  }
                }}
              >
               Cancel                          
              </Button>
                                       
              <Button type="submit" className={primaryButtonClass}>
                                             
                {isCreating ? "Create snapshot" : "Submit"}                     
                   
              </Button>
                                   
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
                                       
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  setDraft({
                    ...selected,
                    quater_flag: selected.quater_flag || "Q1",
                  })
                }
                className="text-[#265f92]"
              >
                                                <Pencil aria-hidden="true" />   
                                            Edit                          
              </Button>
                                       
              <AlertDialog.Root>
                                             
                <AlertDialog.Trigger
                  render={<Button type="button" variant="destructive" />}
                >
                                                   
                  <Trash2 aria-hidden="true" />                                 
                    Delete                              
                </AlertDialog.Trigger>
                                             
                <AlertDialog.Portal>
                                                   
                  <AlertDialog.Backdrop className="fixed inset-0 z-50 bg-slate-900/50" />
                                                   
                  <AlertDialog.Viewport className="fixed inset-0 z-50 grid place-items-center overflow-y-auto p-4">
                                                         
                    <AlertDialog.Popup className="w-full max-w-sm rounded-lg border border-slate-200 bg-white p-5 shadow-lg outline-none">
                                                               
                      <AlertDialog.Title className="text-base font-semibold text-slate-900">
                                                                        Delete
                        snapshot {selected.id}?                                
                                 
                      </AlertDialog.Title>
                                                               
                      <AlertDialog.Description className="mt-2 text-sm text-slate-600">
                                                                        This
                        will remove the snapshot from the list.                
                                                 
                      </AlertDialog.Description>
                                                               
                      <div className="mt-5 flex justify-end gap-2">
                                                                     
                        <AlertDialog.Close
                          render={<Button type="button" variant="outline" />}
                        >
                                                                             
                          Cancel                                              
                        </AlertDialog.Close>
                                                                     
                        <Button
                          type="button"
                          variant="destructive"
                          onClick={() => onDelete(selected.id)}
                        >
                                                                             
                          Delete                                              
                        </Button>
                                                                 
                      </div>
                                                           
                    </AlertDialog.Popup>
                                                     
                  </AlertDialog.Viewport>
                                               
                </AlertDialog.Portal>
                                         
              </AlertDialog.Root>
                                   
            </div>
          )}
                       
        </div>
                     
        <div>
                           
          <div className="grid grid-cols-1 gap-x-8 gap-y-5 rounded-lg border border-slate-200 bg-white p-4">
                                 
            <div>
                                       
              <label className={labelClass} htmlFor="snapshot-id">
                                                Snapshot ID                    
                     
              </label>
                                       
              <Input
                id="snapshot-id"
                value={String(snapshot.id)}
                readOnly
                className={`${fieldClass} bg-slate-50`}
              />
                                   
            </div>
                                 
            <div>
                                       
              <label className={labelClass} htmlFor="snapshot-date-type">
                                                Date type
                {isCreating && " (required)"}                         
              </label>
                                       
              <Input
                ref={dateTypeRef}
                id="snapshot-date-type"
                value={snapshot.date_type}
                onChange={(event) =>
                  draft && setDraft({ ...draft, date_type: event.target.value })
                }
                readOnly={!isEditing}
                required={isCreating}
                aria-invalid={dateTypeError}
                aria-describedby={
                  dateTypeError ? "snapshot-date-type-error" : undefined
                }
                placeholder={isCreating ? "e.g. Monthly forecast" : undefined}
                className={isEditing ? fieldClass : `${fieldClass} bg-slate-50`}
              />
                                       
              {dateTypeError && (
                <p
                  id="snapshot-date-type-error"
                  className="mt-1 text-sm text-red-700"
                >
                                                      Enter a date type.        
                                       
                </p>
              )}
                                   
            </div>
                                 
            <div>
                                       
              <label className={labelClass} htmlFor="snapshot-date">
                                                Snapshot date
                {isCreating && " (required)"}                         
              </label>
                                       
              {isEditing ? (
                <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                                                   
                  <PopoverTrigger
                    render={
                      <Button
                        ref={dateButtonRef}
                        id="snapshot-date"
                        type="button"
                        variant="outline"
                        aria-invalid={dateError}
                        aria-describedby={
                          dateError ? "snapshot-date-error" : undefined
                        }
                        className={`${fieldClass} justify-between px-3 font-normal`}
                      >
                                                                     
                        {date ? format(date, dateFormat) : "Choose a date"}     
                                                               
                        <CalendarDays
                          aria-hidden="true"
                          className="text-[#2f72ae]"
                        />
                                                                 
                      </Button>
                    }
                  />
                                                   
                  <PopoverContent
                    className="w-auto p-0"
                    align="start"
                    aria-label="Choose snapshot date"
                  >
                                                         
                    <Calendar
                      mode="single"
                      required
                      selected={date}
                      onSelect={(value) => {
                        if (draft)
                          setDraft({
                            ...draft,
                            date: format(value, dateFormat),
                          });
                        setCalendarOpen(false);
                      }}
                      defaultMonth={date}
                    />
                                                     
                  </PopoverContent>
                                               
                </Popover>
              ) : (
                <Input
                  id="snapshot-date"
                  value={date ? format(date, dateFormat) : snapshot.date}
                  readOnly
                  className={`${fieldClass} bg-slate-50`}
                />
              )}
                                       
              {dateError && (
                <p
                  id="snapshot-date-error"
                  className="mt-1 text-sm text-red-700"
                >
                                                      Choose a snapshot date.  
                                             
                </p>
              )}
                                   
            </div>
                                 
            <div>
                                       
              <label className={labelClass} htmlFor="snapshot-quarter">
                                                Quarter                        
                 
              </label>
                                       
              {isEditing ? (
                <Select
                  value={snapshot.quater_flag || "Q1"}
                  onValueChange={(value) =>
                    draft &&
                    value !== null &&
                    setDraft({ ...draft, quater_flag: value })
                  }
                >
                                                   
                  <SelectTrigger
                    id="snapshot-quarter"
                    className={`${fieldClass} data-[size=default]:h-9`}
                  >
                                                            <SelectValue />     
                                               
                  </SelectTrigger>
                                                   
                  <SelectContent alignItemWithTrigger={false}>
                                                         
                    {quarters.map((quarter) => (
                      <SelectItem key={quarter} value={quarter}>
                                                                     {quarter} 
                                                               
                      </SelectItem>
                    ))}
                                                     
                  </SelectContent>
                                               
                </Select>
              ) : (
                <Input
                  id="snapshot-quarter"
                  value={snapshot.quater_flag || "Q1"}
                  readOnly
                  className={`${fieldClass} bg-slate-50`}
                />
              )}
                                   
            </div>
                                 
            <div className="sm:col-span-2">
                                       
              <label className={labelClass} htmlFor="snapshot-description">
                                                Description                    
                     
              </label>
                                       
              <textarea
                id="snapshot-description"
                rows={3}
                value={snapshot.desc}
                onChange={(event) =>
                  draft && setDraft({ ...draft, desc: event.target.value })
                }
                readOnly={!isEditing}
                placeholder={
                  isCreating ? "Add an optional description" : undefined
                }
                className="mt-2 block min-h-30 w-full resize-y rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none read-only:bg-slate-50  focus-visible:ring-3 focus-visible:ring-ring/50"
              />
                                   
            </div>
                             
          </div>
                       
        </div>
                 
      </form>
           
    </main>
  );
}

export default SnapshotPage;
