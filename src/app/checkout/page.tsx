"use client";
import Navbar from "@/components/Navbar";
import { BranchSelector } from "@/components/branch-selector";
import { motion } from "framer-motion";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Trash2, ArrowLeft, CreditCard, Phone, Mail, MapPin, Loader2, Minus, Plus } from "lucide-react";

export default function CheckoutPage() {
  const { items, removeFromCart, updateQuantity, clearCart, cartTotal, isCheckoutOpen, closeCheckout, isProcessing, setProcessing } = useCart();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "Addis Ababa",
    branch: "",
    paymentMethod: "stripe" as "stripe" | "cod" | "chapa",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const subtotal = cartTotal();
  const deliveryFee = items.length > 0 ? 50 : 0;
  const total = subtotal + deliveryFee;

  const steps = [
    { num: 1, label: "Details" },
    { num: 2, label: "Payment" },
    { num: 3, label: "Confirm" },
  ];

  const validateStep = (step: number) => {
    const newErrors: Record<string, string> = {};
    if (step === 1) {
      if (!formData.name.trim()) newErrors.name = "Name is required";
      if (!formData.email.trim()) newErrors.email = "Email is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email";
      if (!formData.phone.trim()) newErrors.phone = "Phone is required";
      if (!formData.address.trim()) newErrors.address = "Address is required";
      if (!formData.branch.trim()) newErrors.branch = "Branch is required";
    }
    if (step === 2) {
      if (!formData.paymentMethod) newErrors.paymentMethod = "Please select a payment method";
      if (formData.paymentMethod === "stripe") {
        if (!formData.cardNumber.trim()) newErrors.cardNumber = "Card number is required";
        if (!formData.expiry.trim()) newErrors.expiry = "Expiry date is required";
        if (!formData.cvv.trim()) newErrors.cvv = "CVV is required";
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const handlePlaceOrder = async () => {
    setProcessing(true);
    setErrors({});

    if (formData.paymentMethod === "chapa") {
      try {
        const [first_name, ...last_name_parts] = formData.name.split(" ");
        const response = await fetch("/api/chapa/initialize", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            amount: total,
            email: formData.email,
            first_name,
            last_name: last_name_parts.join(" "),
            phone_number: formData.phone,
            tx_ref: `tx_${Date.now()}`,
            branch: formData.branch,
          }),
        });
        
        const data = await response.json();
        const checkoutUrl = data.data?.checkout_url || data.checkout_url;
        
        if (data.status === "success" && checkoutUrl) {
          window.location.href = checkoutUrl;
          return;
        } else {
          const errorMessage =
            typeof data.message === "string"
              ? data.message
              : data.message
              ? JSON.stringify(data.message)
              : data.error || "Failed to initialize payment";
          setErrors({ paymentMethod: errorMessage });
          setProcessing(false);
          return;
        }
      } catch (err) {
        setErrors({ paymentMethod: "Network error. Please try again." });
        setProcessing(false);
        return;
      }
    }

    // Simulate payment processing for others
    setTimeout(() => {
      setProcessing(false);
      setOrderPlaced(true);
      clearCart();
    }, 2000);
  };

  const inputClass = "w-full p-4 border rounded-xl focus:ring-2 focus:ring-amber-200 focus:border-amber-500 outline-none transition-all";
  const errorClass = "border-red-400 focus:ring-red-200 focus:border-red-500";

  if (orderPlaced) {
    return (
      <main className="min-h-screen bg-[#FDFBF7] pt-20 pb-20">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-lg mx-auto"
          >
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Order Confirmed!</h1>
            <p className="text-gray-600 mb-8">
              Thank you for your order. Your items are being prepared with love.
              We'll notify you when they're ready for pickup.
            </p>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-orange-50">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-600">{item.name} x {item.quantity}</span>
                    <span className="font-semibold">{item.price * item.quantity} ETB</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-4 pt-4 border-t border-gray-100">
                <span className="font-bold">Total:</span>
                <span className="font-bold text-xl text-amber-600">{total} ETB</span>
              </div>
              <button
                onClick={() => window.location.href = "/"}
                className="mt-8 bg-amber-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-amber-700 transition-all"
              >
                Continue Browsing
              </button>
            </div>
          </motion.div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FDFBF7] pt-20 pb-20">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4">Checkout</h1>
          <p className="text-xl text-gray-500">
            {items.length} items in your cart. Let's complete your order!
          </p>
        </motion.div>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-6xl mb-6">🍯</p>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
              Start shopping by browsing our delicious menu!
            </p>
            <a href="/menu">
              <button className="bg-amber-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-amber-700 transition-all">
                Browse Menu
              </button>
            </a>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-6">
                <div className="flex gap-4">
                  {steps.map((step, i) => (
                    <div key={step.num} className="flex items-center flex-1">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                        currentStep >= step.num
                          ? "bg-amber-600 text-white"
                          : "bg-gray-200 text-gray-600"
                      }`}>
                        {currentStep > step.num ? <span className="text-xs">✓</span> : step.num}
                      </div>
                      <div className="ml-3 hidden sm:block">
                        <p className={`text-sm font-semibold ${currentStep >= step.num ? "text-amber-600" : "text-gray-400"}`}>
                          {step.label}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-3xl shadow-sm border border-orange-50 p-8">
                  {currentStep === 1 && (
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={`${inputClass} ${errors.name ? errorClass : ""}`}
                          placeholder="John Doe"
                        />
                        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={`${inputClass} ${errors.email ? errorClass : ""}`}
                          placeholder="john@example.com"
                        />
                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Phone</label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className={`${inputClass} ${errors.phone ? errorClass : ""}`}
                          placeholder="+251 9XX XXX XXX"
                        />
                        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Address</label>
                        <input
                          type="text"
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          className={`${inputClass} ${errors.address ? errorClass : ""}`}
                          placeholder="123 Main Street, Addis Ababa"
                        />
                        {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Pick-up Branch</label>
                        <BranchSelector
                          value={formData.branch}
                          onChange={(val) => setFormData({ ...formData, branch: val })}
                        />
                        {errors.branch && <p className="text-red-500 text-sm mt-1">{errors.branch}</p>}
                      </div>
                    </div>
                  )}

                  {currentStep === 2 && (
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Payment Method</label>
                        <div className="grid grid-cols-1 gap-4">
                          <button
                            type="button"
                            onClick={() => setFormData({ ...formData, paymentMethod: "chapa" })}
                            className={`p-4 rounded-2xl border-2 transition-all ${
                              formData.paymentMethod === "chapa"
                                ? "border-amber-600 bg-amber-50"
                                : "border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                                <CreditCard size={20} className="text-orange-600" />
                              </div>
                              <div>
                                <p className="font-semibold">Chapa (Telebirr, CBE Birr, Cards)</p>
                                <p className="text-xs text-gray-500">Pay securely via Chapa</p>
                              </div>
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => setFormData({ ...formData, paymentMethod: "stripe" })}
                            className={`p-4 rounded-2xl border-2 transition-all ${
                              formData.paymentMethod === "stripe"
                                ? "border-amber-600 bg-amber-50"
                                : "border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                                <CreditCard size={20} className="text-amber-600" />
                              </div>
                              <div>
                                <p className="font-semibold">Stripe / Cards</p>
                                <p className="text-xs text-gray-500">Credit or debit card</p>
                              </div>
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => setFormData({ ...formData, paymentMethod: "cod" })}
                            className={`p-4 rounded-2xl border-2 transition-all ${
                              formData.paymentMethod === "cod"
                                ? "border-amber-600 bg-amber-50"
                                : "border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                                <Phone size={20} className="text-gray-600" />
                              </div>
                              <div>
                                <p className="font-semibold">Cash on Delivery</p>
                                <p className="text-xs text-gray-500">Pay when we deliver</p>
                              </div>
                            </div>
                          </button>
                        </div>
                        {errors.paymentMethod && <p className="text-red-500 text-sm mt-1">{errors.paymentMethod}</p>}
                      </div>

                      {formData.paymentMethod === "stripe" && (
                        <div className="space-y-4">
                          <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">Card Number</label>
                              <input
                                type="text"
                                value={formData.cardNumber}
                                onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                                className={`${inputClass} ${errors.cardNumber ? errorClass : ""}`}
                                placeholder="4242 4242 4242 4242"
                                maxLength={19}
                              />
                              {errors.cardNumber && <p className="text-red-500 text-sm mt-1">{errors.cardNumber}</p>}
                            </div>
                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">CVV</label>
                              <input
                                type="text"
                                value={formData.cvv}
                                onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                                className={`${inputClass} ${errors.cvv ? errorClass : ""}`}
                                placeholder="123"
                                maxLength={4}
                              />
                              {errors.cvv && <p className="text-red-500 text-sm mt-1">{errors.cvv}</p>}
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Expiry Date</label>
                            <input
                              type="text"
                              value={formData.expiry}
                              onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
                              className={`${inputClass} ${errors.expiry ? errorClass : ""}`}
                              placeholder="MM/YY"
                              maxLength={5}
                            />
                            {errors.expiry && <p className="text-red-500 text-sm mt-1">{errors.expiry}</p>}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {currentStep === 3 && (
                    <div className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-gray-50 rounded-2xl p-6">
                          <h3 className="font-bold text-gray-900 mb-4">Billing Details</h3>
                          <div className="space-y-3 text-sm">
                            <p className="flex justify-between"><span className="text-gray-500">Name:</span><span className="font-medium">{formData.name}</span></p>
                            <p className="flex justify-between"><span className="text-gray-500">Email:</span><span className="font-medium">{formData.email}</span></p>
                            <p className="flex justify-between"><span className="text-gray-500">Phone:</span><span className="font-medium">{formData.phone}</span></p>
                            <p className="flex justify-between"><span className="text-gray-500">Address:</span><span className="font-medium">{formData.address}</span></p>
                            <p className="flex justify-between"><span className="text-gray-500">Branch:</span><span className="font-medium">{formData.branch}</span></p>
                            <p className="flex justify-between"><span className="text-gray-500">Payment:</span><span className="font-medium capitalize">{formData.paymentMethod}</span></p>
                          </div>
                        </div>
                        <div className="bg-white rounded-2xl border border-orange-50 p-6">
                          <h3 className="font-bold text-gray-900 mb-4">Order Summary</h3>
                          <div className="space-y-4">
                            {items.map((item) => (
                              <div key={item.id} className="flex items-center gap-4 py-3 border-b border-gray-100 last:border-0">
                                <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover" />
                                <div className="flex-1">
                                  <p className="font-semibold text-sm">{item.name}</p>
                                  <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                                </div>
                                <p className="font-bold text-sm">{(item.price * item.quantity).toLocaleString()} ETB</p>
                              </div>
                            ))}
                          </div>
                          <div className="flex justify-between mt-6 pt-4 border-t border-gray-100">
                            <span className="font-bold">Subtotal:</span>
                            <span className="font-bold">{subtotal.toLocaleString()} ETB</span>
                          </div>
                          <div className="flex justify-between mt-2">
                            <span className="font-bold">Delivery:</span>
                            <span className="font-bold">{deliveryFee} ETB</span>
                          </div>
                          <div className="flex justify-between mt-4 pt-4 border-t border-gray-100 text-lg font-bold">
                            <span className="text-amber-600">Total:</span>
                            <span className="text-amber-600">{total.toLocaleString()} ETB</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between pt-6">
                    {currentStep > 1 && (
                      <button
                        onClick={handleBack}
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
                      >
                        <ArrowLeft size={20} /> Back
                      </button>
                    )}
                    {currentStep < 3 ? (
                      <button
                        onClick={handleNext}
                        className="bg-amber-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-amber-700 transition-all"
                      >
                        Continue to {currentStep === 1 ? "Payment" : "Confirmation"} →
                      </button>
                    ) : (
                      <button
                        onClick={handlePlaceOrder}
                        disabled={isProcessing}
                        className="bg-amber-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-amber-700 transition-all flex items-center gap-2 shadow-xl shadow-amber-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isProcessing ? (
                          <>
                            <Loader2 size={20} className="animate-spin" /> Processing...
                          </>
                        ) : (
                          <>
                            <CreditCard size={20} /> Place Order
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl shadow-sm border border-orange-50 p-8 h-fit">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Your Cart</h3>
                {items.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">Your cart is empty</p>
                ) : (
                  <div className="space-y-4">
                    {items.map((item) => (
                      <div key={item.id} className="flex items-center gap-4 py-4 border-b border-gray-100 last:border-0">
                        <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover" />
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{item.name}</h4>
                          <p className="text-sm text-gray-500">{item.price} ETB each</p>
                          <div className="flex items-center gap-3 mt-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
                            >
                              <Minus size={16} />
                            </button>
                            <span className="font-bold w-8 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
                            >
                              <Plus size={16} />
                            </button>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-red-400 hover:text-red-600 transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                        <div className="font-bold">{(item.price * item.quantity).toLocaleString()} ETB</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
