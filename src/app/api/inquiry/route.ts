import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/client";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, branch, message } = body;

    if (!name || !phone || !branch || !message) {
      return NextResponse.json(
        { error: "Missing required fields (name, phone, branch, message)" },
        { status: 400 }
      );
    }

    // 1. Save Inquiry to Supabase Database
    const supabase = createClient();
    const { data: savedData, error: dbError } = await supabase
      .from("contact_inquiries")
      .insert([
        {
          name,
          phone,
          email: email ? email.trim() : null,
          branch,
          message,
        },
      ])
      .select()
      .single();

    if (dbError) {
      console.error("Database Save Error:", dbError);
      return NextResponse.json({ error: dbError.message }, { status: 500 });
    }

    // 2. AUTOMATED EMAIL DISPATCH (To User's Email)
    if (email && process.env.RESEND_API_KEY) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: "PROSTEELS Kerala <onboarding@resend.dev>",
            to: [email],
            subject: `Inquiry Received - ${branch} | PROSTEELS`,
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; rounded: 10px;">
                <h2 style="color: #dc2626; margin-bottom: 10px;">PROSTEELS KERALA</h2>
                <h3 style="color: #111;">Hi ${name}, Thank you for reaching out!</h3>
                <p style="color: #444; line-height: 1.6;">
                  We have received your inquiry for <strong>${branch}</strong>. Our team is reviewing your requirement and will contact you at <strong>${phone}</strong> shortly.
                </p>
                <div style="background: #f9fafb; padding: 15px; border-radius: 8px; margin: 20px 0;">
                  <strong style="color: #666; text-transform: uppercase; font-size: 12px;">Your Requirement / Message:</strong>
                  <p style="color: #222; margin-top: 5px; font-style: italic;">"${message}"</p>
                </div>
                <p style="color: #777; font-size: 12px; margin-top: 30px;">
                  This is an automated confirmation email from PROSTEELS ${branch}. For immediate assistance, call or WhatsApp us at <strong>+91 97479 73134</strong>.
                </p>
              </div>
            `,
          }),
        });
      } catch (emailErr) {
        console.error("Automated Email Send Error:", emailErr);
      }
    }

    // 3. AUTOMATED SMS / WHATSAPP DISPATCH (To User's Phone Number)
    // If Twilio or Meta WhatsApp API keys are present in env:
    if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
      try {
        const cleanPhone = phone.replace(/[^0-9]/g, "");
        const formattedPhone = cleanPhone.startsWith("91") ? `+${cleanPhone}` : `+91${cleanPhone}`;
        
        const twilioUrl = `https://api.twilio.com/2010-04-01/Accounts/${process.env.TWILIO_ACCOUNT_SID}/Messages.json`;
        const bodyParams = new URLSearchParams({
          From: process.env.TWILIO_PHONE_NUMBER || "",
          To: formattedPhone,
          Body: `Hi ${name}, thank you for contacting ${branch}. We have received your inquiry and our team will get back to you shortly! - PROSTEELS Kerala`,
        });

        await fetch(twilioUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Basic ${Buffer.from(
              `${process.env.TWILIO_ACCOUNT_SID}:${process.env.TWILIO_AUTH_TOKEN}`
            ).toString("base64")}`,
          },
          body: bodyParams,
        });
      } catch (smsErr) {
        console.error("Automated SMS Send Error:", smsErr);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Inquiry submitted and notifications triggered successfully.",
      data: savedData,
    });
  } catch (err: unknown) {
    console.error("API Route Error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Internal Server Error" },
      { status: 500 }
    );
  }
}

