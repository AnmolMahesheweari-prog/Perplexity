const mongoose = require("mongoose");

const msgSchema = new mongoose.Schema(
  {
    chat: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Chat",
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["user", "ai"],
      required: true,
    },
  },
  { timestamps: true },
);

const msgModel = mongoose.model("message", msgSchema);

module.exports = msgModel;
