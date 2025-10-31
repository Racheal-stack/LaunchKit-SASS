import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 })
    }

    const supabase = await createClient()

    const { data, error } = await supabase.from("waitlist").insert([{ email }]).select()

    if (error) {
      // Check if it's a duplicate email error
      if (error.code === "23505") {
        return NextResponse.json({ error: "You're already on the waitlist!" }, { status: 409 })
      }
      throw error
    }

    // TODO: Send confirmation email via Resend or Mailchimp
    console.log("New waitlist signup:", email)

    return NextResponse.json({ message: "Successfully joined waitlist", data }, { status: 200 })
  } catch (error) {
    console.error("Waitlist API error:", error)
    return NextResponse.json({ error: "Failed to join waitlist" }, { status: 500 })
  }
}
