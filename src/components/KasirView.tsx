import { useState } from "react";
import { ShoppingBag, Package, Plus, Minus, CheckCircle2, AlertCircle, ArrowUpCircle } from "lucide-react";
import { Product } from "../types";

interface KasirViewProps {
  products: Product[];
  formatRupiah: (num: number) => string;
  handleRecordSale: (productId: string, quantity: number) => boolean;
  handleAddStock: (productId: string, quantity: number) => boolean;
}

export default function KasirView({ products, formatRupiah, handleRecordSale, handleAddStock }: KasirViewProps) {
  const [mode, setMode] = useState<"jual" | "tambah">("jual");
  const [selectedProductId, setSelectedProductId] = useState<string>(products[0]?.id || "");
  const [quantity, setQuantity] = useState<number>(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "jual") {
      const success = handleRecordSale(selectedProductId, quantity);
      if (success) setQuantity(1);
    } else {
      const success = handleAddStock(selectedProductId, quantity);
      if (success) setQuantity(1);
    }
  };

  return (
    <div className="space-y-6 transition-all duration-300 ease-in-out">
      
      {/* Mode Toggle */}
      <div className="flex bg-slate-200/50 p-1 rounded-xl">
        <button 
          onClick={() => setMode("jual")}
          className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${mode === "jual" ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Catat Penjualan
        </button>
        <button 
          onClick={() => setMode("tambah")}
          className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${mode === "tambah" ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Tambah Stok
        </button>
      </div>

      <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
        <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          {mode === "jual" ? (
            <><ShoppingBag className="w-5 h-5 text-emerald-600" /> Catat Penjualan</>
          ) : (
            <><ArrowUpCircle className="w-5 h-5 text-blue-600" /> Tambah Stok Barang</>
          )}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Pilih Produk</label>
            <div className="relative">
              <select
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className={`w-full appearance-none bg-slate-50 border border-slate-200 text-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 font-medium transition-all ${mode === "jual" ? 'focus:ring-emerald-500' : 'focus:ring-blue-500'}`}
              >
                {products.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.name} - {formatRupiah(p.price)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Kuantitas</label>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-100">
                <Minus className="w-5 h-5" />
              </button>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                className={`w-full text-center font-bold text-lg bg-slate-50 border border-slate-200 text-slate-800 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 ${mode === "jual" ? 'focus:ring-emerald-500' : 'focus:ring-blue-500'}`}
              />
              <button type="button" onClick={() => setQuantity(quantity + 1)} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-100">
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          <button type="submit" className={`w-full mt-2 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 ${mode === "jual" ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200' : 'bg-blue-600 hover:bg-blue-700 shadow-blue-200'}`}>
            {mode === "jual" ? <CheckCircle2 className="w-5 h-5" /> : <ArrowUpCircle className="w-5 h-5" />}
            {mode === "jual" ? "Catat Penjualan" : "Tambah Stok"}
          </button>
        </form>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
          <Package className="w-5 h-5 text-amber-500" />
          Stok Saat Ini
        </h2>
        <div className="space-y-3">
          {products.map(product => {
            const isLowStock = product.stock > 0 && product.stock <= 5;
            const isOutOfStock = product.stock === 0;
            return (
              <div key={product.id} className={`bg-white p-4 rounded-2xl border ${isOutOfStock ? 'border-red-200' : 'border-slate-100'} shadow-sm flex items-center justify-between`}>
                <div>
                  <h3 className="font-bold text-slate-800">{product.name}</h3>
                  <p className="text-sm text-slate-500 font-medium mt-0.5">{formatRupiah(product.price)}</p>
                </div>
                <div className={`flex flex-col items-end ${isOutOfStock ? 'text-red-600' : isLowStock ? 'text-amber-600' : 'text-slate-700'}`}>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider opacity-70">Stok</span>
                    <span className="text-xl font-black">{product.stock}</span>
                  </div>
                  {(isLowStock || isOutOfStock) && (
                    <div className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mt-1.5 ${isOutOfStock ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                      <AlertCircle className="w-3 h-3" />
                      {isOutOfStock ? 'Habis' : 'Hampir Habis'}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
