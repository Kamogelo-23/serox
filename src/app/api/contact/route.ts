import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db/connect";
import Message from "@/lib/models/Message";
import { isValidContactForm } from "@/utils/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, message, service } = body;

    // Validate input
    const validation = isValidContactForm({ name, email, phone, message });
    if (!validation.valid) {
      return NextResponse.json(
        { success: false, errors: validation.errors },
        { status: 400 }
      );
    }

    // Connect to database
    await dbConnect();

    // Create message
    const newMessage = new Message({
      name: name.trim(),
      email: email.trim(),
      phone: phone?.trim() || "",
      service: service?.trim() || "",
      message: message.trim(),
    });

    await newMessage.save();

    // Here you could also send an email notification
    // await sendEmailNotification({name, email, phone, message, service});

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for your submission. We will contact you shortly.",
        data: {
          id: newMessage._id,
          createdAt: newMessage.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to submit form. Please try again later.",
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    // This endpoint could be protected with authentication
    // For now, it's open - implement auth in production

    await dbConnect();
    const messages = await Message.find().sort({ createdAt: -1 }).limit(50);

    return NextResponse.json(
      {
        success: true,
        data: messages,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Get messages error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to retrieve messages.",
      },
      { status: 500 }
    );
  }
}
