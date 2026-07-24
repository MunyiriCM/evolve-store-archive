/**
 * POST /api/subscribe
 * ─────────────────────────────────────────────────────────
 * Handles newsletter signups from the homepage form.
 * Sends the subscriber a welcome email and notifies the
 * store owner of the new signup.
 *
 * This is a lightweight stopgap — it does not maintain a
 * real mailing list. New subscriber emails should be
 * manually added to Mailchimp/Klaviyo (or similar) using
 * the notification email sent to the store owner, until a
 * proper newsletter platform is integrated.
 *
 * Environment variable required:
 *   RESEND_API_KEY = re_xxxxxxxxxxxxxxxxxxxxxxxx
 */

import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const STORE_EMAIL = "Evolutionnexus26@gmail.com";

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address" },
        { status: 400 }
      );
    }

    // Welcome email to the subscriber
    await resend.emails.send({
      from:    "Evolve <onboarding@resend.dev>",
      to:      email,
      subject: "Welcome to Evolve — You're In!",
      html: `
        <div style="font-family: sans-serif; max-width: 500px; margin: 0 auto; padding: 24px; background: #FAF7F4;">
          <h1 style="color:#723B18; font-size: 24px;">Welcome to the movement.</h1>
          <p style="color:#1A1008; font-size: 14px; line-height: 1.6;">
            You're now on the list for new drops, exclusive offers, and early access
            to everything Evolve.
          </p>
          <p style="color:#7A6A5A; font-size: 13px; margin-top: 24px;">
            Evolution Nexus Ltd. — Become. Everyday.
          </p>
        </div>
      `,
    });

    // Notify the store owner of the new subscriber
    await resend.emails.send({
      from:    "Evolve Notifications <onboarding@resend.dev>",
      to:      STORE_EMAIL,
      subject: "New Newsletter Subscriber",
      html: `
        <div style="font-family: sans-serif; max-width: 500px; margin: 0 auto; padding: 24px;">
          <h2 style="color:#723B18;">New Subscriber</h2>
          <p><strong>Email:</strong> ${email}</p>
          <p style="color:#7A6A5A; font-size: 12px; margin-top: 16px;">
            Add this email to your mailing list (Mailchimp/Klaviyo) manually for now.
          </p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("Subscribe error:", error);
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
