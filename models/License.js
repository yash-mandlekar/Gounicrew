import mongoose from "mongoose";

const licenseSchema = new mongoose.Schema({
  shop_id: { type: mongoose.Schema.Types.ObjectId, ref: "Shop", required: true },
  agent_id: { type: mongoose.Schema.Types.ObjectId, ref: "Agent", required: true },
  type: { type: String, required: true },
  issue_date: { type: Date, required: true },
  expiry_date: { type: Date, required: true },
  status: { type: String, required: true },
  documents: { type: String }
}, { timestamps: true });

export default mongoose.model("License", licenseSchema);