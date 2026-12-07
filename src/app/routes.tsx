import { createBrowserRouter } from "react-router";
import { HomePage } from "@/app/components/HomePage";
import { SettingsPage } from "@/app/components/SettingsPage";
import { WalletPage } from "@/app/components/WalletPage";
import { SendMoneyPage } from "@/app/components/SendMoneyPage";
import { ReceiveMoneyPage } from "@/app/components/ReceiveMoneyPage";
import { Layout } from "@/app/components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "wallet", Component: WalletPage },
      { path: "settings", Component: SettingsPage },
      { path: "send", Component: SendMoneyPage },
      { path: "receive", Component: ReceiveMoneyPage },
    ],
  },
]);