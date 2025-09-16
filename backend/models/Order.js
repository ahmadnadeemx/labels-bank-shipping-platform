const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    inputFile: {
      url: { type: String, required: true },  // file storage link (S3, local, etc.)
      name: { type: String },                 // original filename
      type: { type: String },                 // pdf, docx, zip, etc.
    },

    outputFile: {
      url: { type: String },   // admin uploaded result
      name: { type: String },
      type: { type: String },
    },

    paymentId: { type: mongoose.Schema.Types.ObjectId, ref: "Payment" },

    status: {
      type: String,
      enum: ["pending", "processing", "completed", "failed"],
      default: "pending",
    },

    note: { type: String }, // optional admin note
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", OrderSchema);
