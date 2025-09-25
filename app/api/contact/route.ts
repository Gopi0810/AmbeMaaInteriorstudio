import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function POST(req: Request) {
  try {
    const body = await req.json()
    console.log("📩 Incoming form data:", body) // Debug

    // Check env variables
    console.log("SMTP_USER:", process.env.SMTP_USER)
    console.log("TO_EMAIL:", process.env.TO_EMAIL)

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    const { name, email, phone, service, budget, message, newsletter } = body

    const mailOptions = {
      from: `"Interior Design Website" <${process.env.SMTP_USER}>`,
      to: process.env.TO_EMAIL,
      subject: "📩 New Contact Form Submission",
      html: `
        <h2>New Contact Request</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Service:</strong> ${service}</p>
        <p><strong>Budget:</strong> ${budget}</p>
        <p><strong>Message:</strong> ${message}</p>
        <p><strong>Newsletter:</strong> ${newsletter ? "Yes" : "No"}</p>
      `,
    }

    const info = await transporter.sendMail(mailOptions)
    console.log("✅ Email sent:", info.messageId)

    return NextResponse.json({ success: true, message: "Email sent successfully!" })
  } catch (error: any) {
    console.error("❌ Email send error:", error.message)
    return NextResponse.json({ success: false, message: error.message }, { status: 500 })
  }
}
