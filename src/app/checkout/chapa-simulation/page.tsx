"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense } from "react";
import { ChapaBadge } from "@/components/chapa-badge";

function ChapaSimulationContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const tx_ref = searchParams.get("tx_ref") || "MH-SIM-123";
  const amount = searchParams.get("amount") || "0";
  const branch = searchParams.get("branch") || "Unknown";
  const name = searchParams.get("name") || "Valued Customer";
  const phone = searchParams.get("phone") || "0900123456";

  const handlePay = () => {
    router.push(`/order/success?tx_ref=${tx_ref}&simulated=true`);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        <div className="text-center mb-6">
          <div className="flex justify-center mb-2">
            <ChapaBadge />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Milk & Honey Bakery</h2>
          <p className="text-sm text-gray-500">Checkout Simulation (Sandbox)</p>
        </div>

        <div className="space-y-4 mb-8">
          <div className="flex justify-between p-4 bg-gray-50 rounded-xl">
            <span className="font-semibold text-gray-600">Order Amount</span>
            <span className="font-bold text-xl">{amount} ETB</span>
          </div>
          <div className="text-sm text-gray-600">
            <p><strong>Customer:</strong> {name}</p>
            <p><strong>Phone:</strong> {phone}</p>
            <p><strong>Branch:</strong> {branch}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          {["Telebirr", "CBE Birr", "Awash", "Card"].map((method) => (
            <button key={method} className="p-3 border rounded-lg text-sm font-semibold hover:border-amber-500">
              {method}
            </button>
          ))}
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => router.back()}
            className="flex-1 py-3 px-4 border rounded-xl font-bold hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handlePay}
            className="flex-1 py-3 px-4 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-700"
          >
            Pay Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ChapaSimulationPage() {
  return (
    <Suspense fallback={<div>Loading Chapa checkout...</div>}>
      <ChapaSimulationContent />
    </Suspense>
  );
}
