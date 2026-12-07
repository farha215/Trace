import { ArrowLeft, User, Bell, Lock, CreditCard, HelpCircle, LogOut, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router";

const settingsGroups = [
  {
    title: "Account",
    items: [
      { icon: User, label: "Profile", subtitle: "Update your details" },
      { icon: CreditCard, label: "Bank Accounts", subtitle: "Manage linked accounts" },
      { icon: Lock, label: "Security", subtitle: "PIN & authentication" },
    ],
  },
  {
    title: "Preferences",
    items: [
      { icon: Bell, label: "Notifications", subtitle: "Manage alerts" },
    ],
  },
  {
    title: "Support",
    items: [
      { icon: HelpCircle, label: "Help & FAQ", subtitle: "Get support" },
    ],
  },
];

export function SettingsPage() {
  const navigate = useNavigate();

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
        <h1 className="text-2xl tracking-tight text-[#313216]">Settings</h1>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-3xl p-6 mb-8 border border-[#C1BCB1]">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-full bg-[#313216] text-white flex items-center justify-center text-2xl">
            U
          </div>
          <div>
            <h2 className="text-xl mb-1 text-[#313216]">User</h2>
            <p className="text-sm text-[#9F8C6B]">user@upi</p>
          </div>
        </div>
        <div className="pt-4 border-t border-[#C1BCB1]">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-2xl mb-1 text-[#313216]">24</p>
              <p className="text-xs text-[#9F8C6B]">Transactions</p>
            </div>
            <div>
              <p className="text-2xl mb-1 text-[#313216]">₹45.2K</p>
              <p className="text-xs text-[#9F8C6B]">This Month</p>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Groups */}
      <div className="space-y-6">
        {settingsGroups.map((group, groupIndex) => (
          <div key={groupIndex}>
            <h3 className="text-sm text-[#9F8C6B] mb-3 px-2">{group.title}</h3>
            <div className="bg-white rounded-3xl border border-[#C1BCB1] overflow-hidden">
              {group.items.map((item, itemIndex) => (
                <button
                  key={itemIndex}
                  className={`w-full flex items-center gap-4 p-4 hover:bg-[#C1BCB1]/10 transition-colors ${
                    itemIndex !== group.items.length - 1 ? "border-b border-[#C1BCB1]" : ""
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-[#C1BCB1]/20 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-[#313216]" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="mb-0.5 text-[#313216]">{item.label}</p>
                    <p className="text-xs text-[#9F8C6B]">{item.subtitle}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#C1BCB1]" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Logout */}
      <button className="w-full bg-white border border-[#C1BCB1] rounded-2xl py-4 mt-8 flex items-center justify-center gap-3 hover:bg-[#C1BCB1]/10 transition-colors text-[#3C1F0F]">
        <LogOut className="w-5 h-5" />
        <span>Logout</span>
      </button>

      {/* App Version */}
      <p className="text-center text-xs text-[#9F8C6B] mt-8">Version 1.0.0</p>
    </div>
  );
}