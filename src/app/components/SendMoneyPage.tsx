import { useState } from "react";
import { ArrowLeft, User, Search } from "lucide-react";
import { useNavigate } from "react-router";

const recentContacts = [
  { id: 1, name: "Yuki Tanaka", upiId: "yuki@upi", initial: "Y" },
  { id: 2, name: "Hiro Nakamura", upiId: "hiro@upi", initial: "H" },
  { id: 3, name: "Sakura Ito", upiId: "sakura@upi", initial: "S" },
  { id: 4, name: "Kenji Sato", upiId: "kenji@upi", initial: "K" },
];

export function SendMoneyPage() {
  const navigate = useNavigate();
  const [amount, setAmount] = useState("");
  const [selectedContact, setSelectedContact] = useState<number | null>(null);
  const [upiId, setUpiId] = useState("");
  const [note, setNote] = useState("");

  const handleSend = () => {
    if (amount && (selectedContact || upiId)) {
      // Mock send functionality
      alert(`Sent ₹${amount} successfully!`);
      navigate("/");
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
        <h1 className="text-2xl tracking-tight text-[#313216]">Send Money</h1>
      </div>

      {/* Amount Input */}
      <div className="bg-white rounded-3xl p-8 mb-8 border border-[#C1BCB1]">
        <p className="text-sm text-[#9F8C6B] mb-2">Enter Amount</p>
        <div className="flex items-baseline gap-2 mb-6">
          <span className="text-3xl text-[#9F8C6B]">₹</span>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            className="text-5xl bg-transparent outline-none w-full tracking-tight text-[#313216]"
          />
        </div>
        
        {/* Quick Amount Buttons */}
        <div className="grid grid-cols-4 gap-2">
          {[100, 500, 1000, 2000].map((val) => (
            <button
              key={val}
              onClick={() => setAmount(val.toString())}
              className="py-2 text-sm rounded-xl bg-[#C1BCB1]/20 hover:bg-[#C1BCB1]/40 transition-colors text-[#313216]"
            >
              ₹{val}
            </button>
          ))}
        </div>
      </div>

      {/* UPI ID Input */}
      <div className="mb-8">
        <label className="text-sm text-[#9F8C6B] mb-3 block">UPI ID or Phone Number</label>
        <div className="relative">
          <Search className="w-5 h-5 text-[#9F8C6B] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={upiId}
            onChange={(e) => {
              setUpiId(e.target.value);
              setSelectedContact(null);
            }}
            placeholder="name@upi or 9876543210"
            className="w-full bg-white border border-[#C1BCB1] rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-[#9F8C6B] transition-colors text-[#313216]"
          />
        </div>
      </div>

      {/* Recent Contacts */}
      <div className="mb-8">
        <h3 className="text-sm text-[#9F8C6B] mb-3">Recent Contacts</h3>
        <div className="grid grid-cols-4 gap-4">
          {recentContacts.map((contact) => (
            <button
              key={contact.id}
              onClick={() => {
                setSelectedContact(contact.id);
                setUpiId(contact.upiId);
              }}
              className={`flex flex-col items-center gap-2 ${
                selectedContact === contact.id ? "opacity-100" : "opacity-60"
              }`}
            >
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
                  selectedContact === contact.id
                    ? "bg-[#313216] text-white"
                    : "bg-white border border-[#C1BCB1] text-[#313216]"
                }`}
              >
                <span>{contact.initial}</span>
              </div>
              <span className="text-xs text-[#313216] text-center truncate w-full">
                {contact.name.split(" ")[0]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Note */}
      <div className="mb-8">
        <label className="text-sm text-[#9F8C6B] mb-3 block">Add Note (Optional)</label>
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="What's this for?"
          className="w-full bg-white border border-[#C1BCB1] rounded-2xl py-4 px-4 outline-none focus:border-[#9F8C6B] transition-colors text-[#313216]"
        />
      </div>

      {/* Send Button */}
      <button
        onClick={handleSend}
        disabled={!amount || (!selectedContact && !upiId)}
        className="w-full bg-[#313216] text-white rounded-2xl py-4 hover:bg-[#3A3125] transition-colors disabled:bg-[#C1BCB1] disabled:text-[#9F8C6B]"
      >
        Send ₹{amount || "0"}
      </button>
    </div>
  );
}