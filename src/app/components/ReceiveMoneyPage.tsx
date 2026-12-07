import { ArrowLeft, Copy, Share2 } from "lucide-react";
import { useNavigate } from "react-router";
import { useState } from "react";

export function ReceiveMoneyPage() {
  const navigate = useNavigate();
  const [amount, setAmount] = useState("");
  const upiId = "yourname@upi";
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    const message = amount
      ? `Pay me ₹${amount} via UPI: ${upiId}`
      : `My UPI ID: ${upiId}`;
    
    if (navigator.share) {
      navigator.share({
        title: "UPI Payment Request",
        text: message,
      });
    } else {
      handleCopy();
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-12">
        <button
          onClick={() => navigate("/")}
          className="w-10 h-10 rounded-full bg-white border border-[#C1BCB1] flex items-center justify-center hover:bg-[#C1BCB1]/10 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-[#313216]" />
        </button>
        <h1 className="text-2xl tracking-tight text-[#313216]">Receive Money</h1>
      </div>

      {/* Amount Input (Optional) */}
      <div className="bg-white rounded-3xl p-8 mb-8 border border-[#C1BCB1]">
        <p className="text-sm text-[#9F8C6B] mb-2">Request Amount (Optional)</p>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl text-[#9F8C6B]">₹</span>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            className="text-5xl bg-transparent outline-none w-full tracking-tight text-[#313216]"
          />
        </div>
      </div>

      {/* QR Code Placeholder */}
      <div className="bg-white rounded-3xl p-8 mb-8 border border-[#C1BCB1] flex flex-col items-center">
        <div className="w-48 h-48 bg-gradient-to-br from-[#C1BCB1]/30 to-[#9F8C6B]/20 rounded-2xl mb-4 flex items-center justify-center border border-[#C1BCB1]">
          <div className="grid grid-cols-3 gap-2">
            {Array.from({ length: 9 }).map((_, i) => (
              <div
                key={i}
                className={`w-4 h-4 rounded ${
                  Math.random() > 0.5 ? "bg-[#313216]" : "bg-white"
                }`}
              />
            ))}
          </div>
        </div>
        <p className="text-sm text-[#9F8C6B] text-center">
          Scan this QR code to pay
        </p>
      </div>

      {/* UPI ID */}
      <div className="bg-white rounded-3xl p-6 mb-6 border border-[#C1BCB1]">
        <p className="text-sm text-[#9F8C6B] mb-3">Your UPI ID</p>
        <div className="flex items-center justify-between">
          <p className="text-lg text-[#313216]">{upiId}</p>
          <button
            onClick={handleCopy}
            className="w-10 h-10 rounded-full bg-[#C1BCB1]/20 hover:bg-[#C1BCB1]/40 flex items-center justify-center transition-colors"
          >
            <Copy className="w-4 h-4 text-[#313216]" />
          </button>
        </div>
        {copied && (
          <p className="text-xs text-[#313216] mt-2">Copied to clipboard!</p>
        )}
      </div>

      {/* Share Button */}
      <button
        onClick={handleShare}
        className="w-full bg-[#313216] text-white rounded-2xl py-4 flex items-center justify-center gap-3 hover:bg-[#3A3125] transition-colors"
      >
        <Share2 className="w-5 h-5" />
        <span>Share Payment Details</span>
      </button>
    </div>
  );
}