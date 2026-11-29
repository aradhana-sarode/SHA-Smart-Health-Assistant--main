import mongoose from "mongoose";

const VaultRecordSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      enum: ["Prescription", "Lab Report", "Maternal / Pregnancy", "Vaccination", "General Note"],
      default: "General Note",
    },
    // Sensitive data stored strictly in encrypted format
    encryptedContent: {
      type: String,
      required: true,
    },
    recordDate: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.model("VaultRecord", VaultRecordSchema);
