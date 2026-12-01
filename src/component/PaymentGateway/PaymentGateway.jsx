
import { useState } from "react";
import {
  ShieldCheck,
  ArrowRight,
  IndianRupee,
  CheckCircle2,
  Smartphone,
  CreditCard,
  QrCode,
} from "lucide-react";

export default function PaymentGateway() {
  const [amount, setAmount] = useState("");
  const [service, setService] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const services = [
    "Website Development",
    "Video Editing",
    "Graphic Design",
    "Social Media Management",
    "Digital Marketing",
    "Performance Marketing",
    "Other Services",
  ];

  const handlePayment = (e) => {
    e.preventDefault();

    alert("Cashfree payment integration will be connected here.");
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] px-4 py-8 md:px-8 md:py-16">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-10 flex items-center justify-between border-b border-[#e9e5de] pb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#8c5b28] text-2xl font-bold text-white">
              V
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#282522]">
                Vaani 360 Media
              </h2>

              <p className="text-xs text-[#81786d]">
                Spiritual Digital Marketing Agency
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#76664f] md:text-sm">
            <ShieldCheck size={17} />
            <span>Secure Payment</span>
          </div>
        </div>

        {/* Main Layout */}
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_470px] lg:gap-16">

          {/* Left Content */}
          <div className="pt-3">
            <span className="text-xs font-bold tracking-[2px] text-[#9a6c36]">
              PAYMENT PORTAL
            </span>

            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-[#282522] md:text-6xl">
              Make Your
              <br />
              <span className="text-[#9a6c36]">Payment</span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-8 text-[#77716a]">
              Complete your payment securely for the services
              provided by Vaani 360 Media.
            </p>

            <div className="mt-7 flex items-center gap-2 text-sm text-[#6f6a61]">
              <CheckCircle2 size={18} className="text-[#9a6c36]" />
              Simple, secure & seamless payments
            </div>

            {/* Trust Box */}
            <div className="mt-10 flex max-w-md items-center gap-4 rounded-xl border border-[#e8dfd1] bg-[#f1ede5] p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#e4d5bf] text-xl text-[#8c5b28]">
                ॐ
              </div>

              <div>
                <h4 className="text-sm font-semibold text-[#40372d]">
                  Thank you for your trust
                </h4>

                <p className="mt-1 text-xs leading-5 text-[#77716a]">
                  We appreciate your association with Vaani 360 Media.
                </p>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="mt-8">
              <p className="mb-3 text-sm font-semibold text-[#51483e]">
                Supported Payment Methods
              </p>

              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2 rounded-lg border border-[#e7e1d8] bg-white px-4 py-3 text-sm text-[#65594a]">
                  <Smartphone size={17} />
                  UPI Apps
                </div>

                <div className="flex items-center gap-2 rounded-lg border border-[#e7e1d8] bg-white px-4 py-3 text-sm text-[#65594a]">
                  <QrCode size={17} />
                  QR Payment
                </div>
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <div className="rounded-2xl border border-[#e9e5de] bg-white p-5 shadow-[0_8px_30px_rgba(48,37,20,0.04)] md:p-8">

            <div className="mb-7">
              <h2 className="text-2xl font-bold text-[#282522]">
                Payment Details
              </h2>

              <p className="mt-2 text-sm text-[#817a72]">
                Enter your details to continue
              </p>
            </div>

            <form onSubmit={handlePayment} className="space-y-5">

              {/* Service */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#4b453e]">
                  Payment For
                </label>

                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  required
                  className="h-12 w-full rounded-lg border border-[#ded8ce] bg-white px-4 text-sm text-[#282522] outline-none transition focus:border-[#9a6c36]"
                >
                  <option value="">Select a service</option>

                  {services.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* Amount */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#4b453e]">
                  Payment Amount
                </label>

                <div className="flex h-12 overflow-hidden rounded-lg border border-[#ded8ce] focus-within:border-[#9a6c36]">
                  <div className="flex items-center gap-1 border-r border-[#ded8ce] bg-[#f5f2ed] px-4 text-sm text-[#65594a]">
                    <IndianRupee size={16} />
                    INR
                  </div>

                  <input
                    type="number"
                    min="1"
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                    className="w-full border-0 px-4 text-sm outline-none"
                  />
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#4b453e]">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="h-12 w-full rounded-lg border border-[#ded8ce] px-4 text-sm outline-none transition focus:border-[#9a6c36]"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#4b453e]">
                  Mobile Number
                </label>

                <div className="flex h-12 overflow-hidden rounded-lg border border-[#ded8ce] focus-within:border-[#9a6c36]">
                  <span className="flex items-center border-r border-[#ded8ce] bg-[#f5f2ed] px-4 text-sm text-[#65594a]">
                    +91
                  </span>

                  <input
                    type="tel"
                    placeholder="Enter mobile number"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full border-0 px-4 text-sm outline-none"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#4b453e]">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-12 w-full rounded-lg border border-[#ded8ce] px-4 text-sm outline-none transition focus:border-[#9a6c36]"
                />
              </div>

              {/* UPI */}
              <div className="rounded-xl border border-[#e9e5de] bg-[#fcfbf9] p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-semibold text-[#282522]">
                      Payment Method
                    </h4>

                    <p className="mt-1 text-xs text-[#817a72]">
                      UPI payments only
                    </p>
                  </div>

                  <span className="rounded-md bg-[#e8f4e9] px-3 py-1.5 text-xs font-bold text-[#287b3c]">
                    UPI
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {["PhonePe", "Google Pay", "Paytm", "BHIM"].map((app) => (
                    <span
                      key={app}
                      className="rounded-md border border-[#e7e1d8] bg-white px-3 py-2 text-xs text-[#65594a]"
                    >
                      {app}
                    </span>
                  ))}
                </div>

                <p className="mt-3 text-xs leading-5 text-[#817a72]">
                  Pay using any supported UPI application or scan the QR code
                  at checkout.
                </p>
              </div>

              {/* Total */}
              <div className="flex items-center justify-between border-t border-[#e9e5de] pt-5">
                <span className="text-sm text-[#77716a]">
                  Total Payable
                </span>

                <strong className="text-2xl font-bold text-[#29241e]">
                  ₹
                  {amount
                    ? Number(amount).toLocaleString("en-IN")
                    : "0"}
                </strong>
              </div>

              {/* Button */}
              <button
                type="submit"
                className="flex h-14 w-full items-center justify-center gap-2 rounded-lg bg-[#8c5b28] text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#71471e]"
              >
                Continue to Payment
                <ArrowRight size={18} />
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-[#898178]">
                <ShieldCheck size={15} />
                Secure payment processing
              </div>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-[#e9e5de] pt-6 text-xs text-[#8a8278] sm:flex-row">
          <p>
            © {new Date().getFullYear()} Vaani 360 Media. All rights reserved.
          </p>

          <span>Website • Creative • Digital Growth</span>
        </div>
      </div>
    </div>
  );
}
