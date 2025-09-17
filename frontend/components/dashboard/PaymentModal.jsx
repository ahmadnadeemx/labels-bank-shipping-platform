import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CreditCard, CheckCircle, Loader2 } from "lucide-react";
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
  const [paymentIntent, setPaymentIntent] = useState(null);
  const [clientSecret, setClientSecret] = useState(null);

  // Fixed price for the service
  const price = 29.99;

  // Create payment intent when component mounts
  useEffect(() => {
    const createPaymentIntent = async () => {
      try {
        const paymentResponse = await createPayment({
          orderId: order._id,
          amount: price,
        });

        if (paymentResponse?.success) {
          setPaymentIntent({
            id: paymentResponse.data.paymentId,
            clientSecret: paymentResponse.data.clientSecret,
          });
          setClientSecret(paymentResponse.data.clientSecret);
        } else {
          throw new Error("Failed to create payment intent");
        }
      } catch (error) {
        toast.error("Failed to initialize payment");
        console.error("Payment intent creation error:", error);
      }
    };

    if (order && !paymentIntent) {
      createPaymentIntent();
    }
  }, [order, paymentIntent]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements || !clientSecret) {
      toast.error("Payment system not ready. Please try again.");
      return;
    }

    setProcessing(true);

    try {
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
        // Confirm payment on our server
        await confirmPayment(paymentIntent.id);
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
        <div className="flex justify-between items-center mb-4">
          <span className="text-slate-600">Order Total:</span>
          <span className="text-2xl font-bold text-indigo-600">${price}</span>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <CheckCircle size={14} className="text-green-500" />
            File: {order.inputFile?.name}
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <CheckCircle size={14} className="text-green-500" />
            Professional label creation
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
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
          className="flex-1 py-3 px-4 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={!stripe || !elements || !clientSecret || processing}
          className="flex-1 py-3 px-4 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {processing ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <CreditCard size={18} />
              Pay ${price}
            </>
          )}
        </button>
      </div>

      {!clientSecret && (
        <div className="text-center py-4">
          <Loader2 className="animate-spin text-indigo-500 mx-auto mb-2" size={20} />
          <p className="text-sm text-slate-500">Initializing payment system...</p>
        </div>
      )}
    </form>
  );
};

export default function PaymentModal({ order, onSuccess, onCancel }) {
  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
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
                className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <Elements stripe={stripePromise}>
              <PaymentForm
                order={order}
                onSuccess={onSuccess}
                onCancel={onCancel}
              />
            </Elements>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}