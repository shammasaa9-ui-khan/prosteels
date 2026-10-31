import { NextResponse } from "next/server";
import { submitQuoteInquiry, validateQuotePayload } from "@/lib/quoteService";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const payload = {
      branch: body.branch || "",
      customer_name: body.customer_name || body.name || "",
      phone: body.phone || "",
      email: body.email || null,
      product: body.product || "",
      quantity: body.quantity || null,
      delivery_location: body.delivery_location || null,
      urgency: body.urgency || null,
      preferred_contact: body.preferred_contact || "WhatsApp",
      message: body.message || "",
    };

    const validationErrors = validateQuotePayload(payload);
    if (Object.keys(validationErrors).length > 0) {
      return NextResponse.json(
        { 
          success: false, 
          error: "Validation failed. Please check all required fields.", 
          details: validationErrors 
        },
        { status: 400 }
      );
    }

    const result = await submitQuoteInquiry(payload);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || "Unable to submit your enquiry. Please try again." },
        { status: 500 }
      );
    }

    // Optional: Automated Email notification via Resend if RESEND_API_KEY is configured
    if (payload.email && process.env.RESEND_API_KEY) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: "PROSTEELS Kerala <onboarding@resend.dev>",
            to: [payload.email],
            subject: `Quote Request Confirmation - ${payload.branch} | PROSTEELS`,
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
                <h2 style="color: #dc2626; margin-bottom: 10px;">PROSTEELS KERALA</h2>
                <h3 style="color: #111;">Hi ${payload.customer_name}, thank you for your quote request!</h3>
                <p style="color: #444; line-height: 1.6;">
                  We have received your quotation inquiry for <strong>${payload.product}</strong> at our <strong>${payload.branch}</strong> branch.
                </p>
                <div style="background: #f9fafb; padding: 15px; border-radius: 8px; margin: 20px 0;">
                  <strong style="color: #666; text-transform: uppercase; font-size: 12px;">Request Details:</strong>
                  <p style="color: #222; margin: 5px 0;"><strong>Branch:</strong> ${payload.branch}</p>
                  <p style="color: #222; margin: 5px 0;"><strong>Product:</strong> ${payload.product}</p>
                  ${payload.quantity ? `<p style="color: #222; margin: 5px 0;"><strong>Quantity:</strong> ${payload.quantity}</p>` : ''}
                  ${payload.delivery_location ? `<p style="color: #222; margin: 5px 0;"><strong>Delivery Location:</strong> ${payload.delivery_location}</p>` : ''}
                  <p style="color: #222; margin: 5px 0;"><strong>Preferred Contact:</strong> ${payload.preferred_contact}</p>
                </div>
                <p style="color: #777; font-size: 12px; margin-top: 25px;">
                  Our branch team will contact you shortly via ${payload.preferred_contact || 'WhatsApp'}. You can also reach us directly at <strong>+91 97479 73134</strong>.
                </p>
              </div>
            `,
          }),
        });
      } catch (emailErr) {
        console.error("[back_Get a Quote] Resend email dispatch error:", emailErr);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Your enquiry has been submitted successfully.",
      data: result.data,
    });
  } catch (err: unknown) {
    console.error("[back_Get a Quote] API error:", err);
    return NextResponse.json(
      { success: false, error: "Unable to submit your enquiry. Please try again." },
      { status: 500 }
    );
  }
}

