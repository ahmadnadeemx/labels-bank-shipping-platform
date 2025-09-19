import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CreditCard, CheckCircle, Loader2, FileText } from "lucide-react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { createPayment, confirmPayment } from "@/apis/paymentApi";
import toast from "react-hot-toast";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
);

const PaymentForm = ({ order, onSuccess, onCancel }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);

  // Calculate price based on label count
  const pricePerLabel = 3;
  const totalAmount =
    order.totalAmount || (order.labelCount || 1) * pricePerLabel;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      toast.error("Payment system not ready. Please try again.");
      return;
    }

    setProcessing(true);

    try {
      // Create payment intent
      const paymentResponse = await createPayment({
        orderId: order._id,
        amount: totalAmount,
      });

      if (!paymentResponse?.success) {
        throw new Error("Failed to create payment intent");
      }

      const { clientSecret, paymentId } = paymentResponse.data;

      // Confirm payment with Stripe
      const { error: confirmError, paymentIntent: confirmedIntent } =
        await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: elements.getElement(CardElement),
          },
        });

      if (confirmError) {
        throw new Error(confirmError.message);
      }

      if (confirmedIntent.status === "succeeded") {
        await confirmPayment(paymentId);
        onSuccess();
        toast.success("Payment successful!");
      }
    } catch (error) {
      console.error("Payment error:", error);
      toast.error(error.message || "Payment failed. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-slate-50 rounded-lg p-4">
        <div className="flex items-center gap-3 mb-4">
          <FileText className="text-indigo-500" size={20} />
          <div>
            <h3 className="font-medium text-slate-800">
              {order.inputFile?.name}
            </h3>
            <p className="text-sm text-slate-500">
              {order.labelCount || "Calculating"} labels
            </p>
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex justify-between items-center">
            <span className="text-slate-600">Label Count:</span>
            <span className="font-medium">
              {order.labelCount || "Calculating..."}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-600">Price per Label:</span>
            <span className="font-medium">$3.00</span>
          </div>
          <div className="border-t border-slate-200 pt-2 flex justify-between items-center">
            <span className="text-slate-800 font-medium">Total Amount:</span>
            <span className="text-2xl font-bold text-indigo-600">
              ${totalAmount.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="space-y-3 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <CheckCircle size={14} className="text-green-500" />
            Professional label creation
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle size={14} className="text-green-500" />
            Fast delivery (24-48 hours)
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <label className="block text-sm font-medium text-slate-700">
          Card Details
        </label>
        <div className="border border-slate-300 rounded-lg p-3">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: "16px",
                  color: "#424770",
                  "::placeholder": {
                    color: "#aab7c4",
                  },
                },
              },
            }}
          />
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          disabled={processing}
          className="flex-1 py-3 px-4 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors disabled:opacity-50 cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={!stripe || !elements || processing}
          className="flex-1 py-3 px-4 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
        >
          {processing ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <CreditCard size={18} />
              Pay ${totalAmount.toFixed(2)}
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default function PaymentModal({ order, onSuccess, onCancel }) {
  const [initializing, setInitializing] = useState(true);

  // Simulate initialization process
  useEffect(() => {
    const timer = setTimeout(() => {
      setInitializing(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-2xl shadow-xl max-w-md w-full mx-auto"
        >
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-slate-800">
                Complete Payment
              </h2>
              <button
                onClick={onCancel}
                disabled={initializing}
                className="p-1 text-slate-400 hover:text-slate-600 transition-colors disabled:opacity-50 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {initializing ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Loader2
                  className="animate-spin text-indigo-500 mb-4"
                  size={40}
                />
                <p className="text-slate-600 font-medium text-lg">
                  Initializing payment system...
                </p>
                <p className="text-slate-500 text-sm mt-2">
                  Please wait a moment
                </p>
              </div>
            ) : (
              <Elements stripe={stripePromise}>
                <PaymentForm
                  order={order}
                  onSuccess={onSuccess}
                  onCancel={onCancel}
                />
              </Elements>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}