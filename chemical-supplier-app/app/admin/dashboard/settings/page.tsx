"use client"

import { useState } from "react"
import { Save, Building2, Phone, MapPin, FileText } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { companyInfo as initialCompany, type CompanyInfo } from "@/lib/dummy-data"

export default function AdminSettingsPage() {
  const [company, setCompany] = useState<CompanyInfo>(initialCompany)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [newRegion, setNewRegion] = useState("")

  function handleSave() {
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    }, 800)
  }

  function addRegion() {
    if (newRegion.trim() && !company.servedRegions.includes(newRegion.trim())) {
      setCompany((prev) => ({
        ...prev,
        servedRegions: [...prev.servedRegions, newRegion.trim()],
      }))
      setNewRegion("")
    }
  }

  function removeRegion(region: string) {
    setCompany((prev) => ({
      ...prev,
      servedRegions: prev.servedRegions.filter((r) => r !== region),
    }))
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Settings</h1>
          <p className="mt-1 text-sm text-muted-foreground">Manage your company information and site details.</p>
        </div>
        <Button onClick={handleSave} disabled={saving}>
          {saving ? (
            <>
              <span className="size-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
              Saving...
            </>
          ) : saved ? (
            "Saved!"
          ) : (
            <>
              <Save className="size-4" />
              Save Changes
            </>
          )}
        </Button>
      </div>

      {/* Company Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="size-4" />
            Company Information
          </CardTitle>
          <CardDescription>Basic company details displayed on the public site.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-foreground">Company Name</label>
              <Input
                value={company.companyName}
                onChange={(e) => setCompany((prev) => ({ ...prev, companyName: e.target.value }))}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-foreground">Year Established</label>
              <Input
                type="number"
                value={company.yearEstablished}
                onChange={(e) => setCompany((prev) => ({ ...prev, yearEstablished: Number(e.target.value) }))}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-foreground">Tagline</label>
            <Input
              value={company.tagline}
              onChange={(e) => setCompany((prev) => ({ ...prev, tagline: e.target.value }))}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-foreground">About Text</label>
            <Textarea
              value={company.aboutText}
              onChange={(e) => setCompany((prev) => ({ ...prev, aboutText: e.target.value }))}
              rows={4}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-foreground">GSTIN</label>
            <Input
              value={company.gstin}
              onChange={(e) => setCompany((prev) => ({ ...prev, gstin: e.target.value }))}
            />
          </div>
        </CardContent>
      </Card>

      {/* Contact Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="size-4" />
            Contact Details
          </CardTitle>
          <CardDescription>Phone, email, and WhatsApp information.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-foreground">Email</label>
              <Input
                type="email"
                value={company.email}
                onChange={(e) => setCompany((prev) => ({ ...prev, email: e.target.value }))}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-foreground">Phone</label>
              <Input
                type="tel"
                value={company.phone}
                onChange={(e) => setCompany((prev) => ({ ...prev, phone: e.target.value }))}
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-foreground">WhatsApp Number</label>
            <Input
              value={company.whatsappNumber}
              onChange={(e) => setCompany((prev) => ({ ...prev, whatsappNumber: e.target.value }))}
            />
            <p className="text-xs text-muted-foreground">Include country code (e.g., +919876543210)</p>
          </div>
        </CardContent>
      </Card>

      {/* Address */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="size-4" />
            Address
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-foreground">Street Address</label>
            <Input
              value={company.address}
              onChange={(e) => setCompany((prev) => ({ ...prev, address: e.target.value }))}
            />
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-foreground">City</label>
              <Input
                value={company.city}
                onChange={(e) => setCompany((prev) => ({ ...prev, city: e.target.value }))}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-foreground">State</label>
              <Input
                value={company.state}
                onChange={(e) => setCompany((prev) => ({ ...prev, state: e.target.value }))}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-foreground">Pincode</label>
              <Input
                value={company.pincode}
                onChange={(e) => setCompany((prev) => ({ ...prev, pincode: e.target.value }))}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Served Regions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="size-4" />
            Served Regions
          </CardTitle>
          <CardDescription>Regions displayed on the public site where you deliver.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            {company.servedRegions.map((region) => (
              <Badge
                key={region}
                variant="secondary"
                className="cursor-pointer text-sm transition-colors hover:bg-destructive/10 hover:text-destructive"
                onClick={() => removeRegion(region)}
              >
                {region}
                <span className="ml-1">&times;</span>
              </Badge>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Add a region..."
              value={newRegion}
              onChange={(e) => setNewRegion(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addRegion())}
            />
            <Button variant="outline" onClick={addRegion}>
              Add
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
