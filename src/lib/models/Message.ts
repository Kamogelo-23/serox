import mongoose, { Schema, model } from "mongoose";

const messageSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide a name"],
      trim: true,
      maxlength: [50, "Name cannot be more than 50 characters"],
    },
    email: {
      type: String,
      required: [true, "Please provide an email"],
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Please provide a valid email"],
    },
    phone: {
      type: String,
      required: false,
      trim: true,
    },
    service: {
      type: String,
      required: false,
      trim: true,
    },
    message: {
      type: String,
      required: [true, "Please provide a message"],
      maxlength: [1000, "Message cannot be more than 1000 characters"],
    },
    read: {
      type: Boolean,
      default: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Message || model("Message", messageSchema);
