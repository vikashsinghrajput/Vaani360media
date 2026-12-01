const express = require("express");
const cors = require("cors");
require("dotenv").config();

const paymentRoutes = require("./src/routes/payment.routes");

const app = express();

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://vaani360media.in",
    "https://www.vaani360media.in",
  ],
}));

app.use(express.json());

// Payment API
app.use("/api/payment", paymentRoutes);

// Test API
app.get("/", (req, res) => {
  res.send("Vaani 360 Media Payment Server is running 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});