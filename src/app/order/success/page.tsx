"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import Navbar from "@/components/Navbar";
import { BRANCHES } from "@/lib/branches";
import { useCart } from "@/context/CartContext";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const tx_ref = searchParams.get("tx_ref");
  const { clearCart } = useCart();
  const [paymentStatus, setPaymentStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [orderDetails, setOrderDetails] = useState({
    reference: "",
    branch: "",
    name: "",
    email: "",
    phone: "",
    total: "",
    items: [] as string[],
  });

  useEffect(() => {
    const verifyPayment = async () => {
      if (!tx_ref) {
        setPaymentStatus("No payment reference found.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`/api/chapa/verify?tx_ref=${tx_ref}`);
        const data = await response.json();

        if (data.status === "success") {
          setPaymentStatus("Payment successful!");
          clearCart();
          const tx = data.data || {};
          const branchId = tx.meta?.branch || data.meta?.branch;
          const branch = Object.values(BRANCHES).find(
            (b) => b.id === branchId || b.name === branchId
          );
          const fullName = [tx.first_name, tx.last_name].filter(Boolean).join(" ");
          setOrderDetails({
            reference: tx.reference || tx_ref || "",
            branch: branch?.name || branchId || "Lebu Mebrat",
            name: fullName || tx.customer?.first_name || "Customer",
            email: tx.email || tx.customer?.email || "customer@example.com",
            phone: tx.phone_number || tx.customer?.phone_number || "N/A",
            total: String(tx.amount ?? data.amount ?? "0"),
            items: tx.meta?.items || data.meta?.items || [],
          });
        } else {
          setPaymentStatus("Payment verification failed.");
        }
      } catch (error) {
        setPaymentStatus("Failed to verify payment.");
      } finally {
        setLoading(false);
      }
    };

    verifyPayment();
  }, [tx_ref]);

  return (
    <div className="min-h-screen bg-[#FDFBF7] pt-20 pb-20">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            {loading ? "Verifying payment..." : paymentStatus || "Thank you!"}
          </h1>
          <p className="text-lg text-gray-500">
            Your order has been received and is being prepared for fulfillment.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-orange-50 p-8 max-w-lg mx-auto">
          {!loading && orderDetails.branch && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                  <span className="text-amber-600 font-bold">{orderDetails.branch[0]}</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900">Order Fulfilled by</p>
                  <p className="text-gray-600">{orderDetails.branch} Branch</p>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4 space-y-2">
                {orderDetails.reference && (
                  <p className="flex justify-between">
                    <span className="text-gray-500">Reference</span>
                    <span className="text-gray-900 font-mono text-sm">{orderDetails.reference}</span>
                  </p>
                )}
                <p className="flex justify-between">
                  <span className="text-gray-500">Customer</span>
                  <span className="text-gray-900">{orderDetails.name}</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-gray-500">Email</span>
                  <span className="text-gray-900">{orderDetails.email}</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-gray-500">Phone</span>
                  <span className="text-gray-900">{orderDetails.phone}</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-gray-500">Total Paid</span>
                  <span className="text-gray-900">{orderDetails.total} ETB</span>
                </p>
              </div>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-gray-100 text-center">
            <a
              href="/"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-amber-600 text-white font-bold hover:bg-amber-700 transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Continue Browsing
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <OrderSuccessContent />
    </Suspense>
  );
}
