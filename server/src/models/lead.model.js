import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    status: {
      type: String,
      enum: ["New", "Contacted", "Qualified", "Won", "Lost"],
      default: "New",
    },
    source: { type: String, default: "Website" },
    notes: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Lead", leadSchema);
