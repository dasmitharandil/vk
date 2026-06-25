import { Sidebar } from "@/components/sidebar";
import { DashboardContent } from "@/components/dashboard-content";

export default function Home() {
  return (
    <div className="flex h-screen w-full bg-[#F5F5F5] overflow-hidden">
      <div className="hidden md:block flex-shrink-0">
        <Sidebar />
      </div>
      <div className="flex-1 py-2 pr-2 flex flex-col min-w-0 h-full">
        <DashboardContent />
      </div>
    </div>
  );
}
