import mongoose from "mongoose";

const ReportSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    ChatId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Chat",
      index: true,
    },
    OriginalName: {
      type: String,
      required: true,
    },
    rawText: {
      type: String,
    },
    summary: {
      type: String,
    },
    labName: {
      type: String,
      required: false,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    reportType: {
      type: String,
      required: true,
    },

    ReportSize: {
      type: Number,
      required: true,
    },
    reportData: {
      type: Object,
      default: {},
    },
  },
  { timestamps: true }
);
const Report = mongoose.model("Report", ReportSchema);

export default Report;