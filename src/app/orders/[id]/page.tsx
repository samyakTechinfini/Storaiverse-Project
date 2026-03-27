"use client";

import Link from "next/link";

// ── Types ─────────────────────────────────────────────────────────────────────
type StepStatus = "done" | "active" | "pending";

interface OrderStep {
  label: string;
  status: StepStatus;
}

// ── Sample data ───────────────────────────────────────────────────────────────
const order = {
  id: "ORD-881",
  placedAt: "March 10, 2026 at 14:02 PM",
  paymentStatus: "PAID",
  fulfillmentStatus: "DELIVERED",
  item: {
    title: "The Quantum Architect's",
    format: "Print + PDF",
    language: "English",
    unit: "1 x NIT",
    pages: "24 PAGES",
    price: "$29.00",
    image: null, // replace with real image src if available
  },
  subtotal: "$29.00",
  shippingCost: "$0.00",
  tax: "$0.00",
  total: "$29.00",
  transaction: {
    status: "SUCCESSFUL",
    stripeId: "pi_30a9XkHJ72nKq1bV0x28dM2q",
    paymentMethod: "Visa ending in 4242",
    lastWebhook: "Today, 14:22:10 PM",
    grossAmount: "$29.00",
    processingFee: "-$1.14",
    netSettlement: "$27.86",
  },
  customer: {
    name: "Sarah Miller",
    email: "sarah.in@example.com",
    initials: "SM",
    color: "bg-blue-100 text-blue-600",
    orders: 4,
    spent: "$116",
    books: 3,
  },
  orderInfo: {
    orderId: "#ORD-881",
    bookId: "B-1294",
    format: "PDF + Print",
    language: "English",
    pages: 24,
  },
  shippingInfo: {
    name: "Sarah Miller",
    address: "123 Innovation Drive, Ste 400",
    city: "San Francisco, CA 94103",
    carrier: "FedEx #91223",
    trackingStatus: "DELIVERED",
  },
};

const steps: OrderStep[] = [
  { label: "Order Placed", status: "done" },
  { label: "Payment", status: "done" },
  { label: "Generating", status: "done" },
  { label: "Ready", status: "done" },
  { label: "Delivered", status: "done" },
];

// ── Action Button ─────────────────────────────────────────────────────────────
function ActionButton({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10
      text-sm font-medium text-gray-700 dark:text-gray-300
      hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
    >
      <span className="text-gray-400">{icon}</span>
      {label}
    </button>
  );
}

// ── Step indicator ────────────────────────────────────────────────────────────
function StepIndicator({ steps }: { steps: OrderStep[] }) {
  return (
    <div className="flex items-start gap-0 mt-6">
      {steps.map((step, i) => (
        <div key={step.label} className="flex flex-col items-center flex-1">
          <div className="flex items-center w-full">
            {/* Left line */}
            {i > 0 && (
              <div
                className={`h-0.5 flex-1 ${step.status === "done" ? "bg-emerald-400" : "bg-gray-200 dark:bg-white/10"}`}
              />
            )}
            {/* Circle */}
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border-2
              ${
                step.status === "done"
                  ? "border-emerald-400 bg-emerald-400"
                  : step.status === "active"
                    ? "border-blue-500 bg-white dark:bg-[#111827]"
                    : "border-gray-200 dark:border-white/10 bg-white dark:bg-[#111827]"
              }`}
            >
              {step.status === "done" && (
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              )}
              {step.status === "active" && (
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
              )}
            </div>
            {/* Right line */}
            {i < steps.length - 1 && (
              <div
                className={`h-0.5 flex-1 ${steps[i + 1].status === "done" ? "bg-emerald-400" : "bg-gray-200 dark:bg-white/10"}`}
              />
            )}
          </div>
          {/* Label */}
          <span
            className={`text-xs mt-2 font-medium text-center
            ${step.status === "done" ? "text-emerald-500" : "text-gray-400 dark:text-gray-500"}`}
          >
            {step.label}
          </span>
        </div>
      ))}
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function OrderDetailPage() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Order #{order.id}
          </h1>
          <p className="text-sm text-gray-400 mt-0.5">
            Placed on {order.placedAt}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-white/10 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
              />
            </svg>
            Print
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-white/10 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
            Export PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* ── LEFT COLUMN ── */}
        <div className="lg:col-span-2 space-y-11">
          {/* Order Status */}
          <div className="bg-white dark:bg-[#111827] rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-white/5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-gray-900 dark:text-white">
                Order Status
              </h2>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                  {order.paymentStatus}
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  {order.fulfillmentStatus}
                </span>
              </div>
            </div>
            <StepIndicator steps={steps} />
          </div>

          {/* Items Ordered */}
          <div className="bg-white dark:bg-[#111827] rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-white/5">
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-6">
              Items Ordered
            </h2>

            {/* Item row */}
            <div className="flex items-start gap-5 pb-7 border-b border-gray-100 dark:border-white/5">
              {/* Book cover placeholder */}
              <div className="w-20 h-28 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-500/20 flex items-center justify-center flex-shrink-0 overflow-hidden">
                <svg
                  className="w-9 h-9 text-amber-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <div className="flex-1 min-w-0 py-1">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                    {order.item.title}
                  </h3>
                  <span className="text-sm font-bold text-gray-900 dark:text-white flex-shrink-0">
                    {order.item.price}
                  </span>
                </div>
                <p className="text-xs text-gray-400 mb-3">
                  Format: {order.item.format} • Language: {order.item.language}
                </p>
                <div className="flex gap-2">
                  <span className="text-xs font-medium px-3 py-1 rounded-md bg-gray-100 text-gray-500 dark:bg-white/10 dark:text-gray-400">
                    {order.item.unit}
                  </span>
                  <span className="text-xs font-medium px-3 py-1 rounded-md bg-gray-100 text-gray-500 dark:bg-white/10 dark:text-gray-400">
                    {order.item.pages}
                  </span>
                </div>
              </div>
            </div>

            {/* Price breakdown */}
            <div className="mt-6 space-y-4">
              {[
                { label: "Subtotal", value: order.subtotal },
                { label: "Shipping (FedEx Ground)", value: order.shippingCost },
                { label: "Estimated Tax", value: order.tax },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">
                    {label}
                  </span>
                  <span className="text-gray-700 dark:text-gray-300">
                    {value}
                  </span>
                </div>
              ))}
              <div className="flex justify-between text-sm font-bold pt-4 mt-2 border-t border-gray-100 dark:border-white/5">
                <span className="text-gray-900 dark:text-white text-base">
                  Total
                </span>
                <span className="text-blue-600 dark:text-blue-400 text-lg">
                  {order.total}
                </span>
              </div>
            </div>
          </div>

          {/* Transaction Details */}
          <div className="bg-white dark:bg-[#111827] rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-white/5">
            <div className="flex items-center justify-between mb-7">
              <h2 className="text-base font-bold text-gray-900 dark:text-white">
                Transaction Details
              </h2>
              <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <svg className="w-3 h-3 fill-emerald-500" viewBox="0 0 8 8">
                  <circle cx="4" cy="4" r="4" />
                </svg>
                {order.transaction.status}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {/* Left: payment info */}
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-2">
                    Stripe Payment ID
                  </p>
                  <p className="text-sm font-mono text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-white/5 px-4 py-3 rounded-xl break-all">
                    {order.transaction.stripeId}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-2">
                    Payment Method
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-6 bg-blue-600 rounded-md flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-[9px] font-bold">
                        VISA
                      </span>
                    </div>
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {order.transaction.paymentMethod}
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-2">
                    Last Webhook
                  </p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    {order.transaction.lastWebhook}
                  </p>
                </div>
              </div>

              {/* Right: settlement breakdown */}
              <div className="bg-gray-50 dark:bg-white/5 rounded-2xl p-6 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">
                    Gross Amount
                  </span>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">
                    {order.transaction.grossAmount}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">
                    Processing Fee
                  </span>
                  <span className="font-semibold text-red-500">
                    {order.transaction.processingFee}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold pt-4 border-t border-gray-200 dark:border-white/10">
                  <span className="text-gray-900 dark:text-white">
                    Net Settlement
                  </span>
                  <span className="text-emerald-500 text-base">
                    {order.transaction.netSettlement}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div className="space-y-5">
          {/* Customer card */}
          <div className="bg-white dark:bg-[#111827] rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-white/5">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-4">
              Customer
            </p>
            <div className="flex items-center gap-3 mb-5">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${order.customer.color}`}
              >
                {order.customer.initials}
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900 dark:text-white">
                  {order.customer.name}
                </p>
                <p className="text-xs text-gray-400">{order.customer.email}</p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 divide-x divide-gray-100 dark:divide-white/5 border border-gray-100 dark:border-white/5 rounded-xl overflow-hidden mb-4">
              {[
                { label: "ORDERS", value: order.customer.orders },
                { label: "SPENT", value: order.customer.spent },
                { label: "BOOKS", value: order.customer.books },
              ].map(({ label, value }) => (
                <div key={label} className="px-3 py-3 text-center">
                  <p className="text-sm font-bold text-gray-900 dark:text-white">
                    {value}
                  </p>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mt-0.5">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            <Link href="/users/sarah-miller">
              <button className="w-full py-2 text-sm font-semibold text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-white/10 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                View Profile
              </button>
            </Link>
          </div>

          {/* Order Info card */}
          <div className="bg-white dark:bg-[#111827] rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-white/5">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-4">
              Order Info
            </p>
            <div className="space-y-3">
              {[
                {
                  label: "Order ID",
                  value: order.orderInfo.orderId,
                  blue: false,
                },
                { label: "Book ID", value: order.orderInfo.bookId, blue: true },
                { label: "Format", value: order.orderInfo.format, blue: false },
                {
                  label: "Language",
                  value: order.orderInfo.language,
                  blue: false,
                },
                { label: "Pages", value: order.orderInfo.pages, blue: false },
              ].map(({ label, value, blue }) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-2"
                >
                  <span className="text-sm text-gray-400 dark:text-gray-500">
                    {label}
                  </span>
                  <span
                    className={`text-sm font-semibold ${blue ? "text-blue-500" : "text-gray-800 dark:text-gray-100"}`}
                  >
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Shipping card */}
          <div className="bg-white dark:bg-[#111827] rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-white/5">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-4">
              Shipping
            </p>
            <div className="flex gap-3 mb-4">
              <div className="mt-0.5 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-3.5 h-3.5 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                  {order.shippingInfo.name}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {order.shippingInfo.address}
                </p>
                <p className="text-xs text-gray-400">
                  {order.shippingInfo.city}
                </p>
              </div>
            </div>

            {/* Tracking */}
            <div className="flex items-center justify-between bg-gray-50 dark:bg-white/5 rounded-xl px-4 py-3">
              <div>
                <p className="text-xs font-semibold text-blue-500 hover:underline cursor-pointer">
                  {order.shippingInfo.carrier}
                </p>
                <p className="text-xs text-blue-500 hover:underline cursor-pointer mt-0.5">
                  Track Shipment
                </p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                {order.shippingInfo.trackingStatus}
              </span>
            </div>
          </div>

          {/* Actions card */}
          <div className="bg-white dark:bg-[#111827] rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-white/5">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-4">
              Actions
            </p>
            <div className="space-y-2.5">
              <ActionButton
                label="Download PDF"
                icon={
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                }
              />
              <ActionButton
                label="Resend to Customer"
                icon={
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                }
              />
              <ActionButton
                label="Re-run Generation"
                icon={
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
