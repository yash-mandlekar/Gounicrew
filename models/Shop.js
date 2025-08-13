import mongoose from "mongoose";

const shopSchema = new mongoose.Schema({
  manager_id: { type: mongoose.Schema.Types.ObjectId, ref: "Manager", required: true },
  name: { type: String, required: true },
  address: { type: String, required: true },
  ward: { type: String, required: true },
  owner_name: { type: String, required: true },
  owner_phone: { type: String, required: true },
  trade_type: { type: String, required: true },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true }
}, { timestamps: true });

export default mongoose.model("Shop", shopSchema);