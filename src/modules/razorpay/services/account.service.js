const axios = require("axios");
const RazorpayAccount = require("../models/RazorpayAccount");

exports.createLinkedAccount = async (data) => {
    try {
        // Check if owner already has a linked account
        const existingAccount = await RazorpayAccount.findOne({
            ownerId: data.ownerId,
        });

        if (existingAccount) {
            throw new Error("Linked account already exists for this owner.");
        }

        const payload = {
            email: data.email,
            phone: data.phone,
            type: data.type,
            reference_id: data.reference_id,
            legal_business_name: data.legal_business_name,
            business_type: data.business_type,
            contact_name: data.contact_name,
            profile: data.profile,
            legal_info: data.legal_info
        };

        // Call Razorpay Route API
        const response = await axios.post(
            "https://api.razorpay.com/v2/accounts",
            payload,
            {
                auth: {
                    username: process.env.RAZORPAY_KEY_ID,
                    password: process.env.RAZORPAY_KEY_SECRET
                }
            }
        );

        // Save account details in MongoDB
        const account = await RazorpayAccount.create({
            ownerId: data.ownerId,
            pgId: data.pgId,

            razorpayAccountId: response.data.id,

            email: data.email,
            phone: data.phone,

            type: data.type,

            referenceId: data.reference_id,

            legalBusinessName: data.legal_business_name,

            businessType: data.business_type,

            contactName: data.contact_name,

            profile: {
                category: data.profile.category,
                subcategory: data.profile.subcategory,
                addresses: {
                    registered: {
                        street1: data.profile.addresses.registered.street1,
                        street2: data.profile.addresses.registered.street2,
                        city: data.profile.addresses.registered.city,
                        state: data.profile.addresses.registered.state,
                        postalCode: data.profile.addresses.registered.postal_code,
                        country: data.profile.addresses.registered.country
                    }
                }
            },

            legalInfo: {
                pan: data.legal_info.pan,
                gst: data.legal_info.gst
            },

            status: response.data.status
        });

        return account;
    } catch (error) {
        console.error("Status:", error.response?.status);

        console.error("Response:", JSON.stringify(error.response?.data, null, 2));

        throw new Error(
            error.response?.data?.error?.description || error.message
        );
    }
};