"use client"

import type React from "react"

import { useRef, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Save, School, ImageIcon, Globe, User } from "lucide-react"

export function SchoolProfile() {
  const fileRef = useRef<HTMLInputElement | null>(null)
  const [logoUrl, setLogoUrl] = useState<string | null>(null)
  const [profile, setProfile] = useState({
    motto: "Inspiring Excellence",
    accreditation: "Regional Board of Education",
    founded: "1984",
    principal: "Dr. Jane Williams",
    website: "https://www.edumanage.edu",
    about: "",
    twitter: "",
    facebook: "",
    instagram: "",
    linkedin: "",
  })

  const onUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    if (!f) return
    const url = URL.createObjectURL(f)
    setLogoUrl(url)
  }

  const handleSave = () => {
    console.log("[v0] Saved School Profile:", { profile, logoUrl })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">School Profile</h1>
          <p className="text-muted-foreground">Branding and institutional profile</p>
        </div>
        <Button onClick={handleSave}>
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <School className="h-5 w-5" />
            <div>
              <CardTitle>Branding</CardTitle>
              <CardDescription>Upload your school logo and branding assets</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="h-20 w-20 rounded-md border bg-muted flex items-center justify-center overflow-hidden">
              {logoUrl ? (
                // For external images use next Image with fill, but here we preview a selected blob URL
                <img src={logoUrl || "/placeholder.svg"} alt="Logo preview" className="h-full w-full object-cover" />
              ) : (
                <ImageIcon className="h-6 w-6 text-muted-foreground" />
              )}
            </div>
            <div className="flex gap-2">
              <input ref={fileRef} type="file" accept="image/*" onChange={onUpload} className="hidden" />
              <Button onClick={() => fileRef.current?.click()}>Upload Logo</Button>
              {logoUrl && (
                <Button variant="outline" onClick={() => setLogoUrl(null)}>
                  Remove
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            <div>
              <CardTitle>Institution Details</CardTitle>
              <CardDescription>Key profile details</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="motto">Motto</Label>
              <Input
                id="motto"
                value={profile.motto}
                onChange={(e) => setProfile((s) => ({ ...s, motto: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="accreditation">Accreditation</Label>
              <Input
                id="accreditation"
                value={profile.accreditation}
                onChange={(e) => setProfile((s) => ({ ...s, accreditation: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="founded">Year Founded</Label>
              <Input
                id="founded"
                value={profile.founded}
                onChange={(e) => setProfile((s) => ({ ...s, founded: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="principal">Principal</Label>
              <Input
                id="principal"
                value={profile.principal}
                onChange={(e) => setProfile((s) => ({ ...s, principal: e.target.value }))}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="website">Website</Label>
            <Input
              id="website"
              value={profile.website}
              onChange={(e) => setProfile((s) => ({ ...s, website: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="about">About</Label>
            <Textarea
              id="about"
              rows={5}
              placeholder="Describe your institution..."
              value={profile.about}
              onChange={(e) => setProfile((s) => ({ ...s, about: e.target.value }))}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <User className="h-5 w-5" />
            <div>
              <CardTitle>Social Profiles</CardTitle>
              <CardDescription>Links used on public-facing documents</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="twitter">Twitter/X</Label>
            <Input
              id="twitter"
              value={profile.twitter}
              onChange={(e) => setProfile((s) => ({ ...s, twitter: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="facebook">Facebook</Label>
            <Input
              id="facebook"
              value={profile.facebook}
              onChange={(e) => setProfile((s) => ({ ...s, facebook: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="instagram">Instagram</Label>
            <Input
              id="instagram"
              value={profile.instagram}
              onChange={(e) => setProfile((s) => ({ ...s, instagram: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="linkedin">LinkedIn</Label>
            <Input
              id="linkedin"
              value={profile.linkedin}
              onChange={(e) => setProfile((s) => ({ ...s, linkedin: e.target.value }))}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
