import { ArrowDownLeft, ArrowUpRight, User, Search, TrendingUp, TrendingDown, ShoppingBag, Coffee, Car, Tv, Receipt } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts";
import { useNavigate } from "react-router";
import { CustomPieChart } from "@/app/components/CustomPieChart";

const spendingData = [
  { name: "Food & Dining", value: 12500, color: "#313216", icon: Coffee },
  { name: "Shopping", value: 8300, color: "#3C1F0F", icon: ShoppingBag },
  { name: "Transport", value: 4200, color: "#9F8C6B", icon: Car },
  { name: "Entertainment", value: 3500, color: "#7F5D38", icon: Tv },
  { name: "Bills", value: 6800, color: "#C1BCB1", icon: Receipt },
];

const monthlyData = [
  { month: "Jan", food: 12500, shopping: 8300, transport: 4200, entertainment: 3500, bills: 6800 },
  { month: "Feb", food: 10200, shopping: 9500, transport: 3800, entertainment: 4200, bills: 6800 },
  { month: "Mar", food: 11800, shopping: 7200, transport: 4500, entertainment: 3200, bills: 6800 },
  { month: "Apr", food: 13200, shopping: 8900, transport: 4100, entertainment: 3800, bills: 6800 },
];

const recentTransactions = [
  { id: 1, name: "Cafe Muji", amount: -320, category: "Food & Dining", date: "Jan 30" },
  { id: 2, name: "Salary Deposit", amount: 45000, category: "Income", date: "Jan 28" },
  { id: 3, name: "Metro Card", amount: -500, category: "Transport", date: "Jan 27" },
  { id: 4, name: "Netflix", amount: -649, category: "Entertainment", date: "Jan 25" },
];

export function HomePage() {
  const navigate = useNavigate();
  const totalIncome = 45000;
  const totalExpenses = 35300;

  return (
    <div className="max-w-md mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl tracking-tight mb-1">Hello User!</h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="w-11 h-11 rounded-full bg-[#313216] flex items-center justify-center hover:bg-[#3A3125] transition-colors">
            <Search className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={() => navigate("/settings")}
            className="w-11 h-11 rounded-full bg-[#9F8C6B] flex items-center justify-center hover:bg-[#7F5D38] transition-colors"
          >
            <User className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {/* Daily Review */}
      <div className="bg-gradient-to-br from-[#C1BCB1] to-[#9F8C6B] rounded-3xl p-6 mb-8">
        <h3 className="text-lg mb-4 text-[#313216]">Daily Review</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-[#313216]" />
              <p className="text-xs text-[#313216]">Today's Income</p>
            </div>
            <p className="text-2xl text-[#313216]">₹1,250</p>
          </div>
          <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingDown className="w-4 h-4 text-[#3C1F0F]" />
              <p className="text-xs text-[#3C1F0F]">Today's Expenses</p>
            </div>
            <p className="text-2xl text-[#3C1F0F]">₹820</p>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-white/30">
          <p className="text-sm text-[#313216]">Net: <span className="text-lg">+₹430</span></p>
        </div>
      </div>

      {/* Balance Card */}
      <div className="bg-white rounded-3xl p-6 mb-8 border border-[#C1BCB1]">
        <p className="text-sm text-[#7F5D38] mb-2">Total Balance</p>
        <h2 className="text-4xl mb-6 tracking-tight text-[#313216]">₹{(totalIncome - totalExpenses).toLocaleString()}</h2>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-[#9F8C6B] mb-1">Income</p>
            <p className="text-lg text-[#313216]">+₹{totalIncome.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs text-[#9F8C6B] mb-1">Expenses</p>
            <p className="text-lg text-[#3C1F0F]">-₹{totalExpenses.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-4 mb-12">
        <button
          onClick={() => navigate("/send")}
          className="bg-[#313216] text-white rounded-2xl py-4 px-6 flex items-center justify-center gap-3 hover:bg-[#3A3125] transition-colors"
        >
          <ArrowUpRight className="w-5 h-5" />
          <span>Send</span>
        </button>
        <button
          onClick={() => navigate("/receive")}
          className="bg-white border border-[#C1BCB1] rounded-2xl py-4 px-6 flex items-center justify-center gap-3 hover:bg-[#C1BCB1]/10 transition-colors text-[#313216]"
        >
          <ArrowDownLeft className="w-5 h-5" />
          <span>Receive</span>
        </button>
      </div>

      {/* Spending Analytics - Pie Chart */}
      <div className="mb-8">
        <h3 className="text-lg mb-6 tracking-tight text-[#313216]">Spending Analysis</h3>
        <div className="bg-white rounded-3xl p-6 border border-[#C1BCB1]">
          <CustomPieChart data={spendingData} totalAmount={totalExpenses} />
          
          <div className="space-y-3 mt-6">
            {spendingData.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: item.color }}
                    >
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm text-[#313216]">{item.name}</span>
                  </div>
                  <span className="text-sm text-[#313216]">₹{item.value.toLocaleString()}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Monthly Breakdown */}
      <div className="mb-8">
        <h3 className="text-lg mb-6 tracking-tight text-[#313216]">Monthly Breakdown</h3>
        <div className="bg-white rounded-3xl p-6 border border-[#C1BCB1]">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <XAxis dataKey="month" stroke="#9F8C6B" style={{ fontSize: '12px' }} />
                <YAxis stroke="#9F8C6B" style={{ fontSize: '12px' }} />
                <Bar dataKey="food" stackId="a" fill="#313216" radius={[0, 0, 0, 0]} />
                <Bar dataKey="shopping" stackId="a" fill="#3C1F0F" radius={[0, 0, 0, 0]} />
                <Bar dataKey="transport" stackId="a" fill="#9F8C6B" radius={[0, 0, 0, 0]} />
                <Bar dataKey="entertainment" stackId="a" fill="#7F5D38" radius={[0, 0, 0, 0]} />
                <Bar dataKey="bills" stackId="a" fill="#C1BCB1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div>
        <h3 className="text-lg mb-4 tracking-tight text-[#313216]">Recent Activity</h3>
        <div className="space-y-3">
          {recentTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="bg-white rounded-2xl p-4 border border-[#C1BCB1] flex items-center justify-between"
            >
              <div>
                <p className="mb-1 text-[#313216]">{transaction.name}</p>
                <p className="text-xs text-[#9F8C6B]">{transaction.category} • {transaction.date}</p>
              </div>
              <p
                className={`text-lg ${
                  transaction.amount > 0 ? "text-[#313216]" : "text-[#3C1F0F]"
                }`}
              >
                {transaction.amount > 0 ? "+" : ""}₹{Math.abs(transaction.amount).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}