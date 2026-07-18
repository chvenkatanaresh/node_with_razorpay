const mongoose = require("mongoose");

const razorpayAccountSchema = new mongoose.Schema(
    {
        ownerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        pgId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "PG"
        },

        razorpayAccountId: {
            type: String,
            unique: true
        },

        email: String,

        phone: String,

        type: {
            type: String,
            default: "route"
        },

        referenceId: String,

        legalBusinessName: String,

        businessType: String,

        contactName: String,

        profile: {
            category: String,
            subcategory: String,
            addresses: {
                registered: {
                    street1: String,
                    street2: String,
                    city: String,
                    state: String,
                    postalCode: String,
                    country: String
                }
            }
        },

        legalInfo: {
            pan: String,
            gst: String
        },

        status: {
            type: String,
            default: "created"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "RazorpayAccount",
    razorpayAccountSchema
);