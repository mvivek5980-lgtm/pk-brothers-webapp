"use client"

import { Package, MessageSquare, Eye, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { products, inquiries } from "@/lib/dummy-data"

const stats = [
  {
    title: "Total Products",
    value: products.length,
    icon: Package,
    description: `${products.filter((p) => p.isActive).length} active`,
  },
  {
    title: "New Inquiries",
    value: inquiries.filter((i) => i.status === "NEW").length,
    icon: MessageSquare,
    description: "Awaiting response",
  },
  {
    title: "Total Inquiries",
    value: inquiries.length,
    icon: Eye,
    description: "All time",
  },
  {
    title: "Last Inquiry",
    value: "Today",
    icon: Clock,
    description: inquiries[0]?.name || "None",
  },
]

const statusColors: Record<string, string> = {
  NEW: "bg-blue-100 text-blue-800",
  READ: "bg-yellow-100 text-yellow-800",
  REPLIED: "bg-green-100 text-green-800",
  CLOSED: "bg-muted text-muted-foreground",
}

export default function DashboardOverview() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">Welcome back. Here is an overview of your business.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="py-4">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <stat.icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Inquiries */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Inquiries</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-3">
            {inquiries.slice(0, 5).map((inquiry) => (
              <div
                key={inquiry.id}
                className="flex flex-col gap-2 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-foreground">{inquiry.name}</p>
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[inquiry.status]}`}>
                      {inquiry.status}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-muted-foreground">{inquiry.email}</p>
                  {inquiry.productName && (
                    <Badge variant="secondary" className="mt-1 text-xs">
                      {inquiry.productName}
                    </Badge>
                  )}
                </div>
                <p className="shrink-0 text-xs text-muted-foreground">
                  {new Date(inquiry.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
