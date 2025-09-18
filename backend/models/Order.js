const mongoose = require("mongoose");
const aggregatePaginate = require("mongoose-aggregate-paginate-v2");

const OrderSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    inputFile: {
      url: { type: String, required: true },
      name: { type: String },
      type: { type: String },
    },

    outputFile: {
      url: { type: String },
      name: { type: String },
      type: { type: String },
    },

    paymentId: { type: mongoose.Schema.Types.ObjectId, ref: "Payment" },

    status: {
      type: String,
      enum: ["pending", "processing", "completed", "failed"],
      default: "pending",
    },

    labelCount: { type: Number, default: 0 },
    totalAmount: { type: Number, default: 0 },
    note: { type: String },
  },
  { timestamps: true }
);

// ✅ Add this line
OrderSchema.plugin(aggregatePaginate);

module.exports = mongoose.model("Order", OrderSchema);
