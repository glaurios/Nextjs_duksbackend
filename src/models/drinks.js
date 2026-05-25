import mongoose from "mongoose";

const packSchema = new mongoose.Schema({
  pack: {
    type: Number,
    required: true,
  },

  price: {
    type: Number,
    required: true,
  },

  // ✅ Optional old price for discounts
  oldPrice: {
    type: Number,
    default: null,
  },
});

const drinkSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      default: "",
    },

    size: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["active", "inactive", "few packs left", "out of stock"],
      default: "active",
    },

    available: {
      type: Boolean,
      default: true,
    },

    imageUrl: {
      type: String,
      default: "",
    },

    packs: [packSchema],
  },
  {
    timestamps: true,
  }
);

// ✅ Prevent OverwriteModelError in Next.js
const Drink =
  mongoose.models.Drink || mongoose.model("Drink", drinkSchema);

export default Drink;