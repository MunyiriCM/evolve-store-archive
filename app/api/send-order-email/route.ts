/**
 * POST /api/send-order-email
 * ─────────────────────────────────────────────────────────
 * Sends an order notification email via Resend the moment
 * a customer completes checkout. This is a stopgap while
 * WooCommerce is not yet live — it replaces real order
 * processing with a manual email notification so orders
 * can still be fulfilled by hand (confirm M-Pesa payment,
 * arrange delivery, etc).
 *
 * Environment variable required:
 *   RESEND_API_KEY = re_xxxxxxxxxxxxxxxxxxxxxxxx
 */

import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// Where order notifications are sent — the store owner's inbox
const STORE_EMAIL = "Evolutionnexus26@gmail.com";

interface OrderItem {
  name:     string;
  size:     string;
  colour:   string;
  price:    number;
  quantity: number;
}

interface OrderPayload {
  orderNumber:  string;
  customer: {
    firstName: string;
    lastName:  string;
    email:     string;
    phone:     string;
  };
  address: {
    address1: string;
    address2?: string;
    country:  string;
    county?:  string;
  };
  shipping: {
    label: string;
    cost:  number;
  };
  payment: {
    method:      string;
    mpesaPhone:  string;
  };
  marketingConsent: boolean;
  items:       OrderItem[];
  subtotal:    number;
  total:       number;
}

export async function POST(request: NextRequest) {
  try {
    const order: OrderPayload = await request.json();

    // Build a simple readable items list for the email body
    const itemsHtml = order.items
      .map(
        (item) =>
          `<tr>
            <td style="padding:8px 12px;border-bottom:1px solid #eee;">${item.name}</td>
            <td style="padding:8px 12px;border-bottom:1px solid #eee;">${item.size} / ${item.colour}</td>
            <td style="padding:8px 12px;border-bottom:1px solid #eee;">${item.quantity}</td>
            <td style="padding:8px 12px;border-bottom:1px solid #eee;">KES ${(item.price * item.quantity).toLocaleString()}</td>
          </tr>`
      )
      .join("");

    const emailHtml = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background:#723B18; color:#fff; padding:20px 24px;">
          <h1 style="margin:0; font-size:22px;">New Order — ${order.orderNumber}</h1>
        </div>

        <div style="padding:24px; background:#FAF7F4;">
          <h2 style="font-size:16px; margin-top:0;">Customer Details</h2>
          <p style="margin:4px 0;"><strong>Name:</strong> ${order.customer.firstName} ${order.customer.lastName}</p>
          <p style="margin:4px 0;"><strong>Email:</strong> ${order.customer.email}</p>
          <p style="margin:4px 0;"><strong>Phone:</strong> ${order.customer.phone}</p>

          <h2 style="font-size:16px;">Delivery Address</h2>
          <p style="margin:4px 0;">${order.address.address1}${order.address.address2 ? ", " + order.address.address2 : ""}</p>
          <p style="margin:4px 0;">${order.address.county ? order.address.county + ", " : ""}${order.address.country}</p>

          <h2 style="font-size:16px;">Shipping Method</h2>
          <p style="margin:4px 0;">${order.shipping.label} — KES ${order.shipping.cost.toLocaleString()}</p>

          <h2 style="font-size:16px;">Payment</h2>
          <p style="margin:4px 0;"><strong>Method:</strong> ${order.payment.method}</p>
          <p style="margin:4px 0;"><strong>M-Pesa Number:</strong> ${order.payment.mpesaPhone}</p>
          <p style="margin:4px 0; color:#B03030;"><strong>⚠ Action needed:</strong> Confirm M-Pesa payment with the customer before dispatching.</p>

          <h2 style="font-size:16px;">Items Ordered</h2>
          <table style="width:100%; border-collapse: collapse; background:#fff;">
            <thead>
              <tr style="background:#EDE8E2;">
                <th style="text-align:left; padding:8px 12px;">Product</th>
                <th style="text-align:left; padding:8px 12px;">Size / Colour</th>
                <th style="text-align:left; padding:8px 12px;">Qty</th>
                <th style="text-align:left; padding:8px 12px;">Total</th>
              </tr>
            </thead>
            <tbody>${itemsHtml}</tbody>
          </table>

          <div style="margin-top:16px; text-align:right;">
            <p style="margin:4px 0;">Subtotal: KES ${order.subtotal.toLocaleString()}</p>
            <p style="margin:4px 0; font-size:18px; font-weight:bold;">Total: KES ${order.total.toLocaleString()}</p>
          </div>

          <p style="margin-top:20px; font-size:12px; color:#7A6A5A;">
            Marketing consent: ${order.marketingConsent ? "Yes — customer opted in" : "No"}
          </p>
        </div>
      </div>
    `;

    // Send the notification to the store owner
    await resend.emails.send({
      from:    "Evolve Orders <onboarding@resend.dev>",
      to:      STORE_EMAIL,
      subject: `New Order ${order.orderNumber} — KES ${order.total.toLocaleString()}`,
      html:    emailHtml,
    });

    // Also send a simple confirmation to the customer
    if (order.customer.email) {
      await resend.emails.send({
        from:    "Evolve <onboarding@resend.dev>",
        to:      order.customer.email,
        subject: `Order Confirmed — ${order.orderNumber}`,
        html: `
          <div style="font-family: sans-serif; max-width: 500px; margin: 0 auto; padding: 24px;">
            <h1 style="color:#723B18;">Thank you, ${order.customer.firstName}!</h1>
            <p>Your order <strong>${order.orderNumber}</strong> has been received.</p>
            <p>Total: <strong>KES ${order.total.toLocaleString()}</strong></p>
            <p>Our team will contact you shortly to confirm payment and delivery details.</p>
            <p style="margin-top: 24px; color: #7A6A5A; font-size: 13px;">
              Evolution Nexus Ltd. — Become. Everyday.
            </p>
          </div>
        `,
      });
    }

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("Order email error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to send order email" },
      { status: 500 }
    );
  }
}
