import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function PaymentForm({ onPaymentSuccess }) {
  const location = useLocation();
  const navigate = useNavigate();
  const totalAmount = location.state?.totalAmount || 0;

  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [error, setError] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!cardNumber || !expiry || !cvv) {
      setError("All fields are required.");
      return;
    }

    if (cardNumber.length !== 16 || !/^\d+$/.test(cardNumber)) {
      setError("Invalid card number.");
      return;
    }

    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
      setError("Expiry must be in MM/YY format.");
      return;
    }

    if (cvv.length !== 3 || !/^\d+$/.test(cvv)) {
      setError("Invalid CVV.");
      return;
    }

    setError("");
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      alert("Payment successful! Thank you for your purchase.");
      onPaymentSuccess && onPaymentSuccess();
      navigate("/"); // Redirect to home or order confirmation page
    }, 1500);
  };

  return (
    <form className="payment-form" onSubmit={handleSubmit}>
      <h2>Payment Details</h2>
      {error && <div className="payment-error">{error}</div>}

      <label>
        Card Number
        <input
          type="text"
          maxLength={16}
          value={cardNumber}
          onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ""))}
          placeholder="1234 5678 9012 3456"
        />
      </label>

      <label>
        Expiry (MM/YY)
        <input
          type="text"
          maxLength={5}
          value={expiry}
          onChange={(e) => setExpiry(e.target.value)}
          placeholder="MM/YY"
        />
      </label>

      <label>
        CVV
        <input
          type="password"
          maxLength={3}
          value={cvv}
          onChange={(e) => setCvv(e.target.value.replace(/\D/g, ""))}
          placeholder="123"
        />
      </label>

      <div className="payment-summary">
        Total: <strong>${totalAmount.toFixed(2)}</strong>
      </div>

      <button type="submit" disabled={isProcessing}>
        {isProcessing ? "Processing..." : "Pay Now"}
      </button>
    </form>
  );
}

export default PaymentForm;
