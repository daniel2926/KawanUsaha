"use client";

import { useState, useEffect } from "react";
import { Store, CheckCircle2, AlertCircle } from "lucide-react";
import { Product } from "../types";
import BottomNav from "../components/BottomNav";
import HomeView from "../components/HomeView";
import KasirView from "../components/KasirView";
import MarketingView from "../components/MarketingView";
import AnalisisView from "../components/AnalisisView";

const INITIAL_PRODUCTS: Product[] = [
  { id: "1", name: "Kopi Susu Gula Aren", price: 18000, stock: 12, sold: 0 },
  { id: "2", name: "Keripik Pisang Keju", price: 15000, stock: 4, sold: 0 },
  { id: "3", name: "Risol Mayo", price: 5000, stock: 20, sold: 0 },
  { id: "4", name: "Nasi Bakar Ayam", price: 25000, stock: 8, sold: 0 },
];

export default function KawanUsaha() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState<"home" | "kasir" | "marketing" | "analisis">("home");

  // Global State
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [revenue, setRevenue] = useState<number>(0);
  const [itemsSold, setItemsSold] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<{title: string, message: string, type: 'success' | 'error'} | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const formatRupiah = (number: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(number);
  };

  const showToast = (title: string, message: string, type: 'success' | 'error') => {
    setToastMessage({ title, message, type });
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleRecordSale = (productId: string, quantity: number): boolean => {
    const productIndex = products.findIndex(p => p.id === productId);
    if (productIndex === -1) return false;
    
    const product = products[productIndex];
    if (product.stock < quantity) {
      showToast("Stok Kurang", `Stok ${product.name} tidak cukup.`, "error");
      return false;
    }
    
    const newProducts = [...products];
    newProducts[productIndex].stock -= quantity;
    newProducts[productIndex].sold = (newProducts[productIndex].sold || 0) + quantity;
    setProducts(newProducts);
    
    setRevenue(prev => prev + (product.price * quantity));
    setItemsSold(prev => prev + quantity);
    
    showToast("Sukses", `${quantity} ${product.name} berhasil dicatat.`, "success");
    return true;
  };

  const handleAddStock = (productId: string, quantity: number): boolean => {
    const productIndex = products.findIndex(p => p.id === productId);
    if (productIndex === -1) return false;
    
    const product = products[productIndex];
    
    const newProducts = [...products];
    newProducts[productIndex].stock += quantity;
    setProducts(newProducts);
    
    showToast("Stok Ditambahkan", `${quantity} ${product.name} masuk ke stok.`, "success");
    return true;
  };

  if (showSplash) {
    return (
      <div className="min-h-screen bg-emerald-600 flex flex-col items-center justify-center text-white">
        <Store className="w-24 h-24 mb-4 animate-bounce" />
        <h1 className="text-4xl font-extrabold tracking-tight">KawanUsaha</h1>
        <p className="text-emerald-100 mt-2 font-medium">Bikin Bisnis Makin Praktis</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center sm:py-6">
      <main className="w-full max-w-md bg-white min-h-screen sm:min-h-[850px] sm:rounded-[2rem] shadow-2xl relative overflow-hidden flex flex-col pb-20">
        
        {/* Header */}
        <header className="bg-emerald-600 text-white p-5 pb-6 rounded-b-[2rem] shadow-md z-10 relative">
          <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
            <Store className="w-40 h-40 -mt-8 -mr-8" />
          </div>
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight flex items-center gap-2">
                <Store className="w-6 h-6" />
                KawanUsaha
              </h1>
              <p className="text-emerald-100 mt-1 font-medium text-xs opacity-90">
                {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })}
              </p>
            </div>
            <div className="bg-emerald-500/50 p-2 rounded-full backdrop-blur-sm">
              <img src={`https://api.dicebear.com/7.x/initials/svg?seed=UMKM`} alt="Profile" className="w-8 h-8 rounded-full" />
            </div>
          </div>
        </header>

        <div className="flex-1 p-5 relative z-20 overflow-y-auto">
          {activeTab === "home" && (
            <HomeView 
              revenue={revenue} 
              itemsSold={itemsSold} 
              products={products} 
              setActiveTab={setActiveTab} 
              formatRupiah={formatRupiah} 
            />
          )}
          {activeTab === "kasir" && (
            <KasirView 
              products={products} 
              formatRupiah={formatRupiah} 
              handleRecordSale={handleRecordSale} 
              handleAddStock={handleAddStock} 
            />
          )}
          {activeTab === "marketing" && (
            <MarketingView 
              products={products} 
              formatRupiah={formatRupiah} 
              showToast={showToast} 
            />
          )}
          {activeTab === "analisis" && (
            <AnalisisView 
              products={products} 
              revenue={revenue} 
              itemsSold={itemsSold} 
              setActiveTab={setActiveTab} 
            />
          )}
        </div>

        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Toast Notification */}
        {toastMessage && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-slate-900 text-white p-4 rounded-2xl shadow-2xl z-50 flex items-start gap-3 transition-all">
            {toastMessage.type === 'error' ? (
              <AlertCircle className="w-6 h-6 text-red-400 shrink-0" />
            ) : (
              <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
            )}
            <div>
              <h4 className="font-bold text-sm">{toastMessage.title}</h4>
              <p className="text-xs text-slate-300 mt-1">{toastMessage.message}</p>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
