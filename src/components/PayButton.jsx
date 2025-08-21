import React, { useState } from 'react';
import { DollarSign, Loader2 } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const PayButton = ({ content, variant = 'usdc', onPaywallToggle }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      await createSession();
      setPaid(true);
      if (onPaywallToggle) onPaywallToggle();
    } catch (error) {
      console.error('Payment failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  if (paid) {
    return (
      <span className="text-xs font-medium px-2 py-1 rounded-full bg-green-500/20 text-green-400">
        Paid ✓
      </span>
    );
  }

  return (
    <button
      onClick={handlePayment}
      disabled={isProcessing}
      className={`btn-accent text-xs py-1 px-2 flex items-center space-x-1 disabled:opacity-50 ${
        variant === 'fiat' ? 'btn-secondary' : ''
      }`}
    >
      {isProcessing ? (
        <Loader2 size={12} className="animate-spin" />
      ) : (
        <DollarSign size={12} />
      )}
      <span>{isProcessing ? 'Processing...' : '$2 USDC'}</span>
    </button>
  );
};

export default PayButton;