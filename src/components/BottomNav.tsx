import { Home, ShoppingCart, Sparkles, BarChart3 } from "lucide-react";

interface BottomNavProps {
  activeTab: "home" | "kasir" | "marketing" | "analisis";
  setActiveTab: (tab: "home" | "kasir" | "marketing" | "analisis") => void;
}

export default function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  return (
    <nav className="absolute bottom-0 w-full bg-white border-t border-slate-200 flex justify-around p-2 pb-6 z-30 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
      {[
        { id: "home", icon: Home, label: "Beranda" },
        { id: "kasir", icon: ShoppingCart, label: "Kasir & Stok" },
        { id: "marketing", icon: Sparkles, label: "Marketing" },
        { id: "analisis", icon: BarChart3, label: "Analisis" }
      ].map(tab => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id as any)}
          className={`flex flex-col items-center justify-center w-full py-2 transition-colors ${activeTab === tab.id ? 'text-emerald-600' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <tab.icon className={`w-6 h-6 mb-1 ${activeTab === tab.id ? 'fill-emerald-100 stroke-emerald-600' : ''}`} />
          <span className={`text-[10px] font-bold ${activeTab === tab.id ? 'text-emerald-700' : ''}`}>
            {tab.label}
          </span>
        </button>
      ))}
    </nav>
  );
}
