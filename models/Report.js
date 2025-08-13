import mongoose from "mongoose";

const reportSchema = new mongoose.Schema({
  agent_id: { type: mongoose.Schema.Types.ObjectId, ref: "Agent", required: true },
  report_date: { type: Date, required: true },
  shops_visited: { type: Number, default: 0 },
  licenses_renewed: { type: Number, default: 0 },
  new_licenses: { type: Number, default: 0 },
  issues: { type: String }
}, { timestamps: true });

export default mongoose.model("Report", reportSchema);