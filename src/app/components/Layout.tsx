import { Outlet } from "react-router";
import { FloatingNavigation } from "@/app/components/FloatingNavigation";

export function Layout() {
  return (
    <div className="h-screen w-full bg-[#F5F4F0] flex flex-col">
      <main className="flex-1 overflow-y-auto pb-24">
        <Outlet />
      </main>
      <FloatingNavigation />
    </div>
  );
}