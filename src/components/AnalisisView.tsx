import { BarChart3, TrendingUp, Wallet, PackageOpen } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Product } from "../types";

interface AnalisisViewProps {
  products: Product[];
  revenue: number;
  itemsSold: number;
  setActiveTab: (tab: "home" | "kasir" | "marketing" | "analisis") => void;
}

export default function AnalisisView({ products, revenue, itemsSold, setActiveTab }: AnalisisViewProps) {
  // Sort products by most sold
  const topSoldProducts = [...products].sort((a, b) => (b.sold || 0) - (a.sold || 0));
  
  // Format data for the charts (Filter out products with 0 sales for a cleaner chart, or show all if you want)
  const salesData = products.map(p => ({
    name: p.name,
    terjual: p.sold || 0,
    pendapatan: (p.sold || 0) * p.price
  }));

  const formatRupiah = (number: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(number);
  };

  const bestProduct = topSoldProducts[0];
  const hasSales = itemsSold > 0;

  return (
    <div className="space-y-6 transition-all duration-300 ease-in-out pb-4">
      
      {/* Top Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 flex flex-col justify-center">
          <div className="flex items-center gap-1.5 text-emerald-700 font-bold text-xs mb-1">
            <Wallet className="w-4 h-4" /> Total Pendapatan
          </div>
          <p className="text-xl font-black text-slate-800">{formatRupiah(revenue)}</p>
        </div>
        <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 flex flex-col justify-center">
          <div className="flex items-center gap-1.5 text-blue-700 font-bold text-xs mb-1">
            <PackageOpen className="w-4 h-4" /> Total Terjual
          </div>
          <p className="text-xl font-black text-slate-800">{itemsSold} <span className="text-sm font-medium">item</span></p>
        </div>
      </div>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-600" />
            Produk Terlaris Hari Ini
          </h2>
        </div>
        
        {/* Recharts Area - Item Terjual */}
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm mb-6">
          <h3 className="text-sm font-semibold text-slate-600 mb-4">Kuantitas Terjual (Per Produk)</h3>
          
          {hasSales ? (
            <div className="h-56 w-full mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={salesData} layout="vertical" margin={{ top: 0, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b', fontWeight: 500 }} width={110} />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="terjual" radius={[0, 4, 4, 0]} barSize={24}>
                    {salesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#6366f1' : '#818cf8'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-32 flex flex-col items-center justify-center text-slate-400 bg-slate-50 rounded-xl">
              <PackageOpen className="w-8 h-8 mb-2 opacity-40" />
              <p className="text-sm font-medium">Belum ada penjualan hari ini</p>
            </div>
          )}
        </div>

        {/* Insight Section based on actual data */}
        <div className="space-y-3">
          <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl flex gap-3">
            <TrendingUp className="w-6 h-6 text-indigo-600 shrink-0" />
            <div className="flex-1">
              <h4 className="font-bold text-slate-800 text-sm mb-1">Analisis Otomatis</h4>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                {hasSales && bestProduct 
                  ? `Produk paling laris saat ini adalah "${bestProduct.name}" dengan ${bestProduct.sold} item terjual. Ini menyumbang pendapatan sebesar ${formatRupiah((bestProduct.sold || 0) * bestProduct.price)}!`
                  : `Anda belum mencatat penjualan. Yuk segera mulai berjualan untuk melihat insight otomatis Anda.`}
              </p>
              {hasSales && bestProduct && bestProduct.stock < 10 && (
                <button 
                  onClick={() => setActiveTab("kasir")}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2.5 px-4 rounded-lg shadow-sm shadow-indigo-200 transition-colors"
                >
                  Stok sisa {bestProduct.stock}! Segera Restock
                </button>
              )}
              {!hasSales && (
                <button 
                  onClick={() => setActiveTab("marketing")}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2.5 px-4 rounded-lg shadow-sm shadow-indigo-200 transition-colors"
                >
                  Buat Promo Sekarang
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
