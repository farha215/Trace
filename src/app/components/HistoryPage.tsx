import { ArrowLeft, Filter, Search, TrendingDown, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router";
import { useState } from "react";

const allTransactions = [
  { id: 1, name: "Cafe Muji", amount: -320, category: "Food & Dining", date: "Jan 30", time: "2:30 PM" },
  { id: 2, name: "Salary Deposit", amount: 45000, category: "Income", date: "Jan 28", time: "9:00 AM" },
  { id: 3, name: "Metro Card Recharge", amount: -500, category: "Transport", date: "Jan 27", time: "8:15 AM" },
  { id: 4, name: "Netflix Subscription", amount: -649, category: "Entertainment", date: "Jan 25", time: "11:30 AM" },
  { id: 5, name: "Grocery Store", amount: -2340, category: "Shopping", date: "Jan 24", time: "6:45 PM" },
  { id: 6, name: "Freelance Payment", amount: 12000, category: "Income", date: "Jan 22", time: "3:20 PM" },
  { id: 7, name: "Restaurant", amount: -1850, category: "Food & Dining", date: "Jan 21", time: "8:00 PM" },
  { id: 8, name: "Uber Ride", amount: -280, category: "Transport", date: "Jan 20", time: "7:30 PM" },
  { id: 9, name: "Amazon", amount: -3499, category: "Shopping", date: "Jan 18", time: "2:15 PM" },
  { id: 10, name: "Electricity Bill", amount: -2100, category: "Bills", date: "Jan 15", time: "10:00 AM" },
];

export function HistoryPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTransactions = allTransactions.filter((transaction) =>
    transaction.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalIncome = allTransactions
    .filter((t) => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalExpenses = Math.abs(
    allTransactions
      .filter((t) => t.amount < 0)
      .reduce((sum, t) => sum + t.amount, 0)
  );

  return (
    <div className="max-w-md mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate("/")}
          className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <h1 className="text-2xl tracking-tight">Transaction History</h1>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white rounded-2xl p-4 border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-green-600" />
            </div>
            <p className="text-xs text-gray-400">Income</p>
          </div>
          <p className="text-xl text-green-600">+₹{totalIncome.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center">
              <TrendingDown className="w-4 h-4 text-gray-600" />
            </div>
            <p className="text-xs text-gray-400">Expenses</p>
          </div>
          <p className="text-xl text-gray-700">-₹{totalExpenses.toLocaleString()}</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-3 mb-6">
        <div className="flex-1 relative">
          <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search transactions..."
            className="w-full bg-white border border-gray-200 rounded-2xl py-3 pl-12 pr-4 outline-none focus:border-gray-300 transition-colors"
          />
        </div>
        <button className="w-12 h-12 bg-white border border-gray-200 rounded-2xl flex items-center justify-center hover:bg-gray-50 transition-colors">
          <Filter className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Transactions List */}
      <div className="space-y-3">
        {filteredTransactions.map((transaction) => (
          <div
            key={transaction.id}
            className="bg-white rounded-2xl p-4 border border-gray-100"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex-1">
                <p className="mb-1">{transaction.name}</p>
                <p className="text-xs text-gray-400">
                  {transaction.category} • {transaction.date} at {transaction.time}
                </p>
              </div>
              <p
                className={`text-lg ${
                  transaction.amount > 0 ? "text-green-600" : "text-gray-700"
                }`}
              >
                {transaction.amount > 0 ? "+" : ""}₹
                {Math.abs(transaction.amount).toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>

      {filteredTransactions.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400">No transactions found</p>
        </div>
      )}
    </div>
  );
}
