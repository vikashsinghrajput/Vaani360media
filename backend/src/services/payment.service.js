const {
  CASHFREE_BASE_URL,
  CASHFREE_CLIENT_ID,
  CASHFREE_CLIENT_SECRET,
  CASHFREE_API_VERSION,
} = require("../../config/cashfree");

const createPaymentOrder = async (paymentData) => {
  const {
    amount,
    name,
    phone,
    email,
    service,
  } = paymentData;

  // Validate required details
  if (!amount || !name || !phone || !service) {
    throw new Error("Please provide all required payment details.");
  }

  if (Number(amount) <= 0) {
    throw new Error("Amount must be greater than zero.");
  }

  const orderId = `vaani_${Date.now()}`;

  const payload = {
    order_id: orderId,
    order_amount: Number(amount),
    order_currency: "INR",

    customer_details: {
      customer_id: `customer_${Date.now()}`,
      customer_name: name,
      customer_phone: String(phone).replace(/\D/g, "").slice(-10),
      ...(email ? { customer_email: email } : {}),
    },

    order_note: service,

    order_meta: {
      return_url: `${process.env.FRONTEND_URL}/payment-status?order_id=${orderId}`,
    },
  };

  const response = await fetch(`${CASHFREE_BASE_URL}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-client-id": CASHFREE_CLIENT_ID,
      "x-client-secret": CASHFREE_CLIENT_SECRET,
      "x-api-version": CASHFREE_API_VERSION,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    console.error("Cashfree API Error:", data);
    throw new Error(
      data.message || "Unable to create payment order"
    );
  }

  return {
    orderId: data.order_id,
    paymentSessionId: data.payment_session_id,
    orderStatus: data.order_status,
  };
};

module.exports = {
  createPaymentOrder,
};