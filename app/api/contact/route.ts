import { NextRequest, NextResponse } from "next/server";
import { sendContactEmail, type ContactFormData } from "@/lib/mail";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { name, email, message, projectDetails } = body as ContactFormData;

    // Validate required fields
    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    // Use projectDetails as message if message not provided
    if (!message && projectDetails) {
      body.message = projectDetails;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    await sendContactEmail(body as ContactFormData);

    return NextResponse.json(
      { message: "Your message has been sent successfully. We'll be in touch soon!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500 }
    );
  }
}
