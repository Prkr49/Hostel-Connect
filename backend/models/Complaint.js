const mongoose = require("mongoose");

const {
  AI_CATEGORIES,
  AI_PRIORITIES,
  COMPLAINT_CATEGORIES,
  COMPLAINT_PRIORITIES
} = require("../utils/aiAnalysis");

const complaintSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    category: {
      type: String,
      enum: COMPLAINT_CATEGORIES,
      default: "other"
    },

    priority: {
      type: String,
      enum: COMPLAINT_PRIORITIES,
      default: "medium"
    },

    summary: {
      type: String
    },

    aiAnalysis: {
      category: {
        type: String,
        enum: AI_CATEGORIES
      },

      priority: {
        type: String,
        enum: AI_PRIORITIES
      },

      summary: {
        type: String
      },

      priorityReason: {
        type: String
      },

      suggestedAction: {
        type: String
      },

      source: {
        type: String,
        enum: ["gemini", "manual"],
        default: "gemini"
      },

      overriddenBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      },

      overriddenAt: {
        type: Date
      },

      analyzedAt: {
        type: Date,
        default: Date.now
      }
    },

    sensitive: {
      type: Boolean,
      default: false
    },

    status: {
      type: String,
      enum: [
        "submitted",
        "under_review",
        "in_progress",
        "resolved",
        "closed"
      ],
      default: "submitted"
    },

    statusHistory: [
      {
        status: {
          type: String,
          enum: [
            "submitted",
            "under_review",
            "in_progress",
            "resolved",
            "closed"
          ],
          required: true
        },

        changedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true
        },

        note: {
          type: String
        },

        changedAt: {
          type: Date,
          default: Date.now
        }
      }
    ],

    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },

        privacyLevel: {
      type: String,
      enum: ["normal", "private", "confidential", "anonymous"],
      default: "normal"
    },

    trackingId: {
      type: String,
      unique: true
    },

    isSensitive: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "Complaint",
  complaintSchema
);