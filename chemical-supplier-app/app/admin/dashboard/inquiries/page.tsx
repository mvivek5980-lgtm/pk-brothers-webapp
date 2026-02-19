"use client"

import { useState } from "react"
import { Search, Eye, MessageSquare, ChevronDown, ChevronUp } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { inquiries as initialInquiries, type Inquiry } from "@/lib/dummy-data"

const statusConfig: Record<string, { label: string; bg: string }> = {
  NEW: { label: "New", bg: "bg-blue-100 text-blue-800" },
  READ: { label: "Read", bg: "bg-yellow-100 text-yellow-800" },
  REPLIED: { label: "Replied", bg: "bg-green-100 text-green-800" },
  CLOSED: { label: "Closed", bg: "bg-muted text-muted-foreground" },
}

export default function AdminInquiriesPage() {
  const [inquiryList, setInquiryList] = useState<Inquiry[]>(initialInquiries)
  const [search, setSearch] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const filtered = inquiryList.filter((i) => {
    const matchesSearch =
      !search ||
      i.name.toLowerCase().includes(search.toLowerCase()) ||
      i.email.toLowerCase().includes(search.toLowerCase()) ||
      i.company?.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = filterStatus === "all" || i.status === filterStatus
    return matchesSearch && matchesStatus
  })

  function handleStatusChange(id: string, newStatus: Inquiry["status"]) {
    setInquiryList((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: newStatus } : i))
    )
  }

  function handleNotesChange(id: string, notes: string) {
    setInquiryList((prev) =>
      prev.map((i) => (i.id === id ? { ...i, adminNotes: notes } : i))
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Inquiries</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {inquiryList.length} total ({inquiryList.filter((i) => i.status === "NEW").length} new)
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name, email, company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="NEW">New</SelectItem>
            <SelectItem value="READ">Read</SelectItem>
            <SelectItem value="REPLIED">Replied</SelectItem>
            <SelectItem value="CLOSED">Closed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Inquiry List */}
      {filtered.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <MessageSquare className="mb-3 size-10 text-muted-foreground/50" />
            <p className="text-lg font-medium text-foreground">No inquiries found</p>
            <p className="mt-1 text-sm text-muted-foreground">Try adjusting your search or filters</p>
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((inquiry) => {
            const isExpanded = expandedId === inquiry.id
            const config = statusConfig[inquiry.status]

            return (
              <Card key={inquiry.id} className="overflow-hidden py-0">
                {/* Summary row */}
                <button
                  onClick={() => setExpandedId(isExpanded ? null : inquiry.id)}
                  className="flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-secondary/50"
                >
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-medium text-foreground">{inquiry.name}</p>
                      <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${config.bg}`}>
                        {config.label}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm text-muted-foreground">{inquiry.email}</p>
                    {inquiry.company && (
                      <p className="text-xs text-muted-foreground">{inquiry.company}</p>
                    )}
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    {inquiry.productName && (
                      <Badge variant="secondary" className="hidden text-xs sm:inline-flex">
                        {inquiry.productName}
                      </Badge>
                    )}
                    <span className="text-xs text-muted-foreground">
                      {new Date(inquiry.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                      })}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="size-4 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="size-4 text-muted-foreground" />
                    )}
                  </div>
                </button>

                {/* Expanded details */}
                {isExpanded && (
                  <div className="border-t bg-secondary/30 p-4">
                    <div className="flex flex-col gap-4">
                      {/* Contact details */}
                      <div className="grid gap-3 text-sm sm:grid-cols-3">
                        <div>
                          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Email</p>
                          <a href={`mailto:${inquiry.email}`} className="mt-0.5 text-primary hover:underline">
                            {inquiry.email}
                          </a>
                        </div>
                        {inquiry.phone && (
                          <div>
                            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Phone</p>
                            <a href={`tel:${inquiry.phone}`} className="mt-0.5 text-primary hover:underline">
                              {inquiry.phone}
                            </a>
                          </div>
                        )}
                        {inquiry.productName && (
                          <div>
                            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Product</p>
                            <p className="mt-0.5 text-foreground">{inquiry.productName}</p>
                          </div>
                        )}
                      </div>

                      {/* Message */}
                      <div>
                        <p className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">Message</p>
                        <p className="rounded-lg bg-card p-3 text-sm leading-relaxed text-foreground">{inquiry.message}</p>
                      </div>

                      {/* Status + Notes */}
                      <div className="flex flex-col gap-3 sm:flex-row">
                        <div className="flex flex-col gap-1.5 sm:w-40">
                          <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            Status
                          </label>
                          <Select
                            value={inquiry.status}
                            onValueChange={(val) => handleStatusChange(inquiry.id, val as Inquiry["status"])}
                          >
                            <SelectTrigger className="w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="NEW">New</SelectItem>
                              <SelectItem value="READ">Read</SelectItem>
                              <SelectItem value="REPLIED">Replied</SelectItem>
                              <SelectItem value="CLOSED">Closed</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="flex flex-1 flex-col gap-1.5">
                          <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            Admin Notes
                          </label>
                          <Textarea
                            value={inquiry.adminNotes || ""}
                            onChange={(e) => handleNotesChange(inquiry.id, e.target.value)}
                            placeholder="Add internal notes..."
                            rows={2}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
