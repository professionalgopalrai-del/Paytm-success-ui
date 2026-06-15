const express = require("express");
const router = express.Router();
const Payment = require("../models/Payment");

router.post("/save-payment",async (req,res)=>{
    try{
        const payment = new Payment(req.body);
        await payment.save();

        res.status(201).json({
            message: "Payment Saved",
        });
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    };

});

module.exports = router;


