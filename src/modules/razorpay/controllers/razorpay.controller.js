const accountService = require("../services/account.service");

exports.createLinkedAccount = async (req, res) => {
    try {
        const account = await accountService.createLinkedAccount(req.body);

        res.status(201).json({
            success: true,
            data: account,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};