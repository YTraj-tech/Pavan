import mongoose, { Schema, Document, Model } from "mongoose";

export interface IBloodRequest extends Document {
  patientName: string;
  bloodType: string;
  units: number;
  hospital: string;
  city: string;
  state: string;
  contactName: string;
  phone: string;
  email: string;
  urgency: "normal" | "urgent" | "critical";
  status: "open" | "fulfilled" | "cancelled";
  reason: string;
  requiredBy: Date;
  createdAt: Date;
  updatedAt: Date;
}

const BloodRequestSchema = new Schema<IBloodRequest>(
  {
    patientName: { type: String, required: true, trim: true },
    bloodType: {
      type: String,
      required: true,
      enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    },
    units: { type: Number, required: true, min: 1 },
    hospital: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    contactName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    urgency: {
      type: String,
      enum: ["normal", "urgent", "critical"],
      default: "normal",
    },
    status: {
      type: String,
      enum: ["open", "fulfilled", "cancelled"],
      default: "open",
    },
    reason: { type: String, required: true, trim: true },
    requiredBy: { type: Date, required: true },
  },
  { timestamps: true }
);

const BloodRequest: Model<IBloodRequest> =
  mongoose.models.BloodRequest ||
  mongoose.model<IBloodRequest>("BloodRequest", BloodRequestSchema);

export default BloodRequest;
