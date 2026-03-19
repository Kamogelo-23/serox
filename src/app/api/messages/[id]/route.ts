import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db/connect";
import Message from "@/lib/models/Message";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await dbConnect();
    const message = await Message.findById(id);

    if (!message) {
      return NextResponse.json(
        { success: false, error: "Message not found" },
        { status: 404 }
      );
    }

    // Mark as read
    message.read = true;
    await message.save();

    return NextResponse.json(
      {
        success: true,
        data: message,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Get message error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to retrieve message.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await dbConnect();
    const result = await Message.findByIdAndDelete(id);

    if (!result) {
      return NextResponse.json(
        { success: false, error: "Message not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Message deleted successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete message error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to delete message.",
      },
      { status: 500 }
    );
  }
}
