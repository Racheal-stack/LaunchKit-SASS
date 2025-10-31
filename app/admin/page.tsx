"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Mail, Download, LogOut } from "lucide-react"

interface WaitlistEntry {
  id: string
  email: string
  created_at: string
}

export default function AdminPage() {
  const [token, setToken] = useState("")
  const [authenticated, setAuthenticated] = useState(false)
  const [entries, setEntries] = useState<WaitlistEntry[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    checkAuthentication()
  }, [])

  const checkAuthentication = async () => {
    try {
      const response = await fetch("/api/admin/check-auth")
      if (response.ok) {
        setAuthenticated(true)
        fetchWaitlist()
      }
    } catch (err) {
      console.error("Auth check failed:", err)
    }
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const response = await fetch("/api/admin/verify-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      })

      if (!response.ok) {
        setError("Invalid admin token")
        setLoading(false)
        return
      }

      setAuthenticated(true)
      setToken("")
      await fetchWaitlist()
    } catch (err) {
      setError("Authentication failed")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const fetchWaitlist = async () => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase.from("waitlist").select("*").order("created_at", { ascending: false })

      if (error) throw error
      setEntries(data || [])
    } catch (err) {
      setError("Failed to fetch waitlist")
      console.error(err)
    }
  }

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" })
      setAuthenticated(false)
      setToken("")
      setEntries([])
    } catch (err) {
      console.error(err)
    }
  }

  const exportCsv = () => {
    const csv = [["Email", "Joined Date"], ...entries.map((e) => [e.email, new Date(e.created_at).toLocaleString()])]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `waitlist-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
  }

  const handleDelete = async (id: string) => {
    try {
      const supabase = createClient()
      await supabase.from("waitlist").delete().eq("id", id)
      setEntries(entries.filter((e) => e.id !== id))
    } catch (err) {
      setError("Failed to delete entry")
      console.error(err)
    }
  }

  if (!authenticated) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-6">
        <Card className="w-full max-w-md">
          <div className="p-8">
            <h1 className="text-2xl font-bold text-slate-900 mb-6">Admin Dashboard</h1>
            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                type="password"
                placeholder="Enter admin token"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                className="h-11"
                disabled={loading}
              />
              {error && <p className="text-red-600 text-sm">{error}</p>}
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 h-11" disabled={loading}>
                {loading ? "Verifying..." : "Access Dashboard"}
              </Button>
            </form>
          </div>
        </Card>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
            <p className="text-slate-600 mt-2">{entries.length} waitlist members</p>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={exportCsv}
              variant="outline"
              className="gap-2 bg-transparent"
              disabled={entries.length === 0}
            >
              <Download className="w-4 h-4" />
              Export CSV
            </Button>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="gap-2 text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>

        <Card>
          <div className="p-6">
            {loading ? (
              <p className="text-center text-slate-600">Loading waitlist...</p>
            ) : entries.length === 0 ? (
              <div className="text-center py-12">
                <Mail className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-600 text-lg">No waitlist entries yet</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Email</TableHead>
                      <TableHead>Joined Date</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {entries.map((entry) => (
                      <TableRow key={entry.id}>
                        <TableCell className="font-medium">{entry.email}</TableCell>
                        <TableCell>{new Date(entry.created_at).toLocaleString()}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            onClick={() => handleDelete(entry.id)}
                            variant="ghost"
                            size="sm"
                            className="text-red-600 hover:bg-red-50"
                          >
                            Delete
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>
        </Card>
      </div>
    </main>
  )
}
