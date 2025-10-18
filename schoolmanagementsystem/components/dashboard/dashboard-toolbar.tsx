"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { CalendarIcon, Search } from "lucide-react"
import { format, subDays } from "date-fns"

type DateRange = { from: Date; to: Date }

export function DashboardToolbar({
  title,
  subtitle,
  onSearch,
  defaultRange,
}: {
  title: string
  subtitle?: string
  onSearch?: (q: string) => void
  defaultRange?: DateRange
}) {
  const [query, setQuery] = useState("")
  const [range, setRange] = useState<DateRange>(defaultRange || { from: subDays(new Date(), 7), to: new Date() })

  return (
    <header className="space-y-3">
      <div>
        <h2 className="text-2xl font-semibold text-pretty">{title}</h2>
        {subtitle ? <p className="text-sm text-muted-foreground">{subtitle}</p> : null}
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="flex w-full sm:max-w-sm items-center gap-2">
          <div className="relative w-full">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              aria-label="Search"
              placeholder="Search classes, students, assignments..."
              className="pl-8"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") onSearch?.(query.trim())
              }}
            />
          </div>
          <Button variant="secondary" onClick={() => onSearch?.(query.trim())}>
            Search
          </Button>
        </div>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="justify-start font-normal bg-transparent">
              <CalendarIcon className="mr-2 h-4 w-4" />
              <span className="truncate">
                {format(range.from, "LLL dd, y")} - {format(range.to, "LLL dd, y")}
              </span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-2" align="start">
            <Calendar
              mode="range"
              selected={range}
              defaultMonth={range.from}
              onSelect={(v: any) => v?.from && v?.to && setRange({ from: v.from, to: v.to })}
              numberOfMonths={2}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>
    </header>
  )
}
