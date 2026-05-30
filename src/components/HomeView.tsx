import { TrendingUp, AlertCircle, CheckCircle2, ChevronRight } from "lucide-react";
import { Product } from "../types";

interface HomeViewProps {
  revenue: number;
  itemsSold: number;
  products: Product[];
  setActiveTab: (tab: "home" | "kasir" | "marketing" | "analisis") => void;
  formatRupiah: (num: number) => string;
}

export default function HomeView({ revenue, itemsSold, products, setActiveTab, formatRupiah }: HomeViewProps) {
  const lowStockProducts = products.filter(p => p.stock > 0 && p.stock <= 5);
  const outOfStockProducts = products.filter(p => p.stock === 0);

  return (
    <div className="space-y-6 transition-all duration-300 ease-in-out">
      <section>
        <h2 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-emerald-600" />
          Ringkasan Hari Ini
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-4 rounded-2xl text-white shadow-lg shadow-blue-100 relative overflow-hidden">
            <p className="text-blue-50 text-xs font-semibold mb-1 relative z-10">Pendapatan</p>
            <p className="text-xl font-bold relative z-10">{formatRupiah(revenue)}</p>
          </div>
          <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 p-4 rounded-2xl text-white shadow-lg shadow-indigo-100 relative overflow-hidden">
            <p className="text-indigo-50 text-xs font-semibold mb-1 relative z-10">Barang Terjual</p>
            <p className="text-2xl font-bold relative z-10">{itemsSold} <span className="text-sm font-medium opacity-80">item</span></p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-amber-500" />
          Perlu Perhatian
        </h2>
        
        {lowStockProducts.length === 0 && outOfStockProducts.length === 0 ? (
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-center">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
            <p className="text-sm text-slate-600 font-medium">Stok aman terkendali!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {outOfStockProducts.map(p => (
              <div key={p.id} className="bg-red-50 border border-red-100 p-3 rounded-xl flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-800 text-sm">{p.name}</p>
                  <p className="text-xs text-red-600 font-medium">Stok Habis!</p>
                </div>
                <button onClick={() => setActiveTab("kasir")} className="text-red-700 bg-red-100 p-2 rounded-lg">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
            {lowStockProducts.map(p => (
              <div key={p.id} className="bg-amber-50 border border-amber-100 p-3 rounded-xl flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-800 text-sm">{p.name}</p>
                  <p className="text-xs text-amber-700 font-medium">Sisa {p.stock} item lagi</p>
                </div>
                <button onClick={() => setActiveTab("kasir")} className="text-amber-700 bg-amber-100 p-2 rounded-lg">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
