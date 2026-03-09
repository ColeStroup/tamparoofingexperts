import { NextResponse } from "next/server";

type LeadPayload = {
  fullName: string;
  phone: string;
  email: string;
  propertyAddress: string;
  serviceNeeded: string;
  description: string;
  preferredContactMethod: string;
  consent: boolean;
  website?: string;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitize(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function validateLead(data: LeadPayload) {
  if (data.website) {
    return "spam";
  }

  if (data.fullName.length < 2 || data.fullName.length > 120) {
    return "Please enter a valid full name.";
  }

  if (data.phone.length < 7 || data.phone.length > 25) {
    return "Please enter a valid phone number.";
  }

  if (!EMAIL_REGEX.test(data.email) || data.email.length > 160) {
    return "Please enter a valid email address.";
  }

  if (data.propertyAddress.length < 6 || data.propertyAddress.length > 180) {
    return "Please enter a valid property address.";
  }

  if (data.serviceNeeded.length < 3 || data.serviceNeeded.length > 80) {
    return "Please select a valid service.";
  }

  if (data.description.length < 10 || data.description.length > 2500) {
    return "Please provide a short description of your roofing issue.";
  }

  if (!["Phone", "Email", "Text"].includes(data.preferredContactMethod)) {
    return "Please choose a valid contact method.";
  }

  if (!data.consent) {
    return "Consent is required to submit this form.";
  }

  return null;
}

function getLeadText(data: LeadPayload) {
  return [
    "New Tampa Roofing Experts lead",
    "",
    `Name: ${data.fullName}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Property Address: ${data.propertyAddress}`,
    `Service Needed: ${data.serviceNeeded}`,
    `Preferred Contact Method: ${data.preferredContactMethod}`,
    "",
    "Description:",
    data.description,
  ].join("\n");
}

async function deliverToWebhook(data: LeadPayload) {
  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  if (!webhookUrl) {
    throw new Error("LEAD_WEBHOOK_URL is not configured.");
  }

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      source: "tamparoofingexperts.com",
      submittedAt: new Date().toISOString(),
      lead: data,
    }),
  });

  if (!response.ok) {
    throw new Error("Webhook delivery failed.");
  }
}

async function deliverByEmail(data: LeadPayload) {
  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.LEAD_EMAIL_TO;
  const fromEmail =
    process.env.LEAD_EMAIL_FROM ?? "leads@tamparoofingexperts.com";

  if (!resendApiKey || !toEmail) {
    throw new Error("RESEND_API_KEY or LEAD_EMAIL_TO is not configured.");
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      subject: `New Roofing Lead - ${data.serviceNeeded}`,
      text: getLeadText(data),
    }),
  });

  if (!response.ok) {
    throw new Error("Email delivery failed.");
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<LeadPayload>;
    const payload: LeadPayload = {
      fullName: sanitize(body.fullName),
      phone: sanitize(body.phone),
      email: sanitize(body.email),
      propertyAddress: sanitize(body.propertyAddress),
      serviceNeeded: sanitize(body.serviceNeeded),
      description: sanitize(body.description),
      preferredContactMethod: sanitize(body.preferredContactMethod),
      consent: Boolean(body.consent),
      website: sanitize(body.website),
    };

    const validationError = validateLead(payload);

    if (validationError === "spam") {
      return NextResponse.json({ message: "Request received." });
    }

    if (validationError) {
      return NextResponse.json({ message: validationError }, { status: 400 });
    }

    const mode = (process.env.LEAD_DELIVERY_MODE ?? "log").toLowerCase();

    if (mode === "webhook") {
      await deliverToWebhook(payload);
    } else if (mode === "email") {
      await deliverByEmail(payload);
    } else {
      console.info(getLeadText(payload));
    }

    return NextResponse.json({
      message:
        "Thanks. Your request was received. A team member will contact you shortly.",
    });
  } catch (error) {
    console.error("Quote request submission failed", error);
    return NextResponse.json(
      {
        message:
          "We could not submit your request right now. Please call us directly.",
      },
      { status: 500 },
    );
  }
}
