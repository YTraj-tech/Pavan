import mongoose, { Schema, Document, Model } from "mongoose";

export interface IDonor extends Document {
  name: string;
  bloodType: string;
  phone: string;
  email: string;
  city: string;
  state: string;
  age: number;
  weight: number;
  lastDonated?: Date;
  available: boolean;
  totalDonations: number;
  createdAt: Date;
  updatedAt: Date;
}

const DonorSchema = new Schema<IDonor>(
  {
    name: { type: String, required: true, trim: true },
    bloodType: {
      type: String,
      required: true,
      enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 18, max: 65 },
    weight: { type: Number, required: true, min: 50 },
    lastDonated: { type: Date },
    available: { type: Boolean, default: true },
    totalDonations: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Donor: Model<IDonor> =
  mongoose.models.Donor || mongoose.model<IDonor>("Donor", DonorSchema);

export default Donor;
