import mongoose from "mongoose";

const managerSchema = new mongoose.Schema(
  {
    picture: {
      type: String,
      validate: {
        validator: (v) => /\.(png|jpg|jpeg|gif)$/i.test(v),
        message: "Only PNG, JPG, JPEG, and GIF formats are accepted",
      },
    },
    first_name: { type: String, required: true },
    last_name: { type: String, required: true },
    dob: { type: Date, required: true },
    email: {
      type: String,
      required: true,
      unique: true,
      match: [/^[a-zA-Z0-9._%+-]+@gmail\.com$/, "Only Gmail addresses are allowed"],
    },
    gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
    address: { type: String, required: true },
    phone: { type: String, required: true },
    bio: { type: String },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Manager", managerSchema);
