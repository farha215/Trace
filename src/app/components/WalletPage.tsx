import { ArrowLeft, CreditCard, Plus, TrendingUp, Wallet } from "lucide-react";
import { useNavigate } from "react-router";

const bankAccounts = [
  { id: 1, name: "HDFC Bank", accountNumber: "****1234", balance: 45000, color: "#313216" },
  { id: 2, name: "ICICI Bank", accountNumber: "****5678", balance: 23500, color: "#3C1F0F" },
  { id: 3, name: "SBI", accountNumber: "****9012", balance: 12800, color: "#7F5D38" },
];

const cards = [
  { id: 1, type: "Credit Card", bank: "HDFC", last4: "4532", limit: 50000, used: 12300 },
  { id: 2, type: "Debit Card", bank: "ICICI", last4: "7890", balance: 23500 },
];

export function WalletPage() {
  const navigate = useNavigate();
  const totalBalance = bankAccounts.reduce((sum, acc) => sum + acc.balance, 0);

  return (
    <div className="max-w-md mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate("/")}
          className="w-10 h-10 rounded-full bg-white border border-[#C1BCB1] flex items-center justify-center hover:bg-[#C1BCB1]/10 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-[#313216]" />
        </button>
        <h1 className="text-2xl tracking-tight text-[#313216]">My Wallet</h1>
      </div>

      {/* Total Balance Card */}
      <div className="bg-gradient-to-br from-[#313216] to-[#3C1F0F] rounded-3xl p-6 mb-8 text-white">
        <div className="flex items-center gap-2 mb-2">
          <Wallet className="w-5 h-5" />
          <p className="text-sm opacity-80">Total Balance</p>
        </div>
        <h2 className="text-5xl mb-6 tracking-tight">₹{totalBalance.toLocaleString()}</h2>
        <div className="flex items-center gap-2 text-sm">
          <TrendingUp className="w-4 h-4" />
          <span>+2.5% from last month</span>
        </div>
      </div>

      {/* Bank Accounts */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg tracking-tight text-[#313216]">Bank Accounts</h3>
          <button className="text-sm text-[#7F5D38] hover:text-[#3C1F0F] transition-colors">
            View All
          </button>
        </div>
        <div className="space-y-3">
          {bankAccounts.map((account) => (
            <div
              key={account.id}
              className="bg-white rounded-2xl p-5 border border-[#C1BCB1]"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: account.color }}
                  >
                    <Wallet className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-[#313216] mb-0.5">{account.name}</p>
                    <p className="text-xs text-[#9F8C6B]">{account.accountNumber}</p>
                  </div>
                </div>
                <p className="text-xl text-[#313216]">₹{account.balance.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg tracking-tight text-[#313216]">Cards</h3>
          <button className="w-8 h-8 rounded-full bg-[#313216] flex items-center justify-center hover:bg-[#3A3125] transition-colors">
            <Plus className="w-4 h-4 text-white" />
          </button>
        </div>
        <div className="space-y-3">
          {cards.map((card) => (
            <div
              key={card.id}
              className="bg-gradient-to-br from-[#9F8C6B] to-[#7F5D38] rounded-2xl p-5 text-white"
            >
              <div className="flex items-center gap-2 mb-4">
                <CreditCard className="w-5 h-5" />
                <p className="text-sm opacity-80">{card.type}</p>
              </div>
              <p className="text-2xl mb-4 tracking-widest">•••• •••• •••• {card.last4}</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs opacity-80 mb-1">{card.bank}</p>
                  {card.type === "Credit Card" ? (
                    <p className="text-sm">
                      ₹{card.used?.toLocaleString()} / ₹{card.limit?.toLocaleString()}
                    </p>
                  ) : (
                    <p className="text-sm">Balance: ₹{card.balance?.toLocaleString()}</p>
                  )}
                </div>
                {card.type === "Credit Card" && (
                  <div className="text-right">
                    <p className="text-xs opacity-80">Available</p>
                    <p className="text-lg">₹{((card.limit || 0) - (card.used || 0)).toLocaleString()}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button className="bg-white border border-[#C1BCB1] rounded-2xl py-4 px-6 hover:bg-[#C1BCB1]/10 transition-colors text-[#313216]">
          <Plus className="w-5 h-5 mb-2 mx-auto" />
          <span className="text-sm">Add Account</span>
        </button>
        <button className="bg-white border border-[#C1BCB1] rounded-2xl py-4 px-6 hover:bg-[#C1BCB1]/10 transition-colors text-[#313216]">
          <CreditCard className="w-5 h-5 mb-2 mx-auto" />
          <span className="text-sm">Add Card</span>
        </button>
      </div>
    </div>
  );
}
