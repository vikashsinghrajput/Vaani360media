const { createPaymentOrder } = require("../services/payment.service");

const createOrder = async (req, res) => {
  try {
    const {
      amount,
      name,
      phone,
      email,
      service,
    } = req.body;

    const payment = await createPaymentOrder({
      amount,
      name,
      phone,
      email,
      service,
    });

    return res.status(200).json({
      success: true,
      message: "Payment order created successfully",
      data: payment,
    });
  } catch (error) {
    console.error("Create Payment Error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message || "Payment order creation failed",
    });
  }
};

module.exports = {
  createOrder,
};