const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    leetcodeUsername: {
      type: String,
      default: "",
    },

    leetcodeStats: {
      ranking: {
        type: Number,
        default: 0,
      },

      reputation: {
        type: Number,
        default: 0,
      },

      avatar: {
        type: String,
        default: "",
      },

      totalSolved: {
        type: Number,
        default: 0,
      },

      easySolved: {
        type: Number,
        default: 0,
      },

      mediumSolved: {
        type: Number,
        default: 0,
      },

      hardSolved: {
        type: Number,
        default: 0,
      },
    },

    bookmarks: {
      type: [
        {
          problemId: {
            type: String,
            required: true,
          },

          title: {
            type: String,
            required: true,
          },

          difficulty: {
            type: String,
            required: true,
          },
        },
      ],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);

module.exports = User;