import { useState } from "react";
import { Sparkles, RefreshCw, CheckCircle2, Copy } from "lucide-react";
import { Product } from "../types";

interface MarketingViewProps {
  products: Product[];
  formatRupiah: (num: number) => string;
  showToast: (title: string, msg: string, type: 'success'|'error') => void;
}

export default function MarketingView({ products, formatRupiah, showToast }: MarketingViewProps) {
  const [marketingProduct, setMarketingProduct] = useState<string>(products[0]?.id || "");
  const [generatedCaption, setGeneratedCaption] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateCaption = () => {
    setIsGenerating(true);
    setGeneratedCaption("");
    const product = products.find(p => p.id === marketingProduct);
    
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedCaption(`🌟 PROMO SPESIAL HARI INI! 🌟\n\nNikmati kelezatan ${product?.name} yang bikin harimu makin semangat! 😍✨ Dibuat dari bahan-bahan pilihan berkualitas tinggi.\n\nCuma ${formatRupiah(product?.price || 0)} aja loh!\n\nYuk buruan pesan sebelum kehabisan! Stok terbatas! 🏃‍♀️💨\n\n#${product?.name.replace(/\\s+/g, '')} #KulinerNusantara #JajananHits #UMKMHebat`);
    }, 1500);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedCaption);
    showToast("Disalin", "Konten berhasil disalin ke clipboard", "success");
  };

  return (
    <div className="space-y-6 transition-all duration-300 ease-in-out">
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-5 rounded-2xl text-white shadow-lg shadow-purple-200">
        <Sparkles className="w-8 h-8 mb-2 text-purple-200" />
        <h2 className="text-xl font-bold mb-1">AI Marketing Assistant</h2>
        <p className="text-sm text-purple-100">Bikin konten promosi sosmed otomatis yang menarik perhatian pembeli.</p>
      </div>

      <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
        <label className="block text-sm font-semibold text-slate-700 mb-2">Pilih produk yang ingin dipromosikan:</label>
        <select
          value={marketingProduct}
          onChange={(e) => setMarketingProduct(e.target.value)}
          className="w-full appearance-none bg-slate-50 border border-slate-200 text-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 font-medium mb-4"
        >
          {products.map(p => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>

        <button 
          onClick={handleGenerateCaption}
          disabled={isGenerating}
          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 px-4 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-70"
        >
          {isGenerating ? (
            <RefreshCw className="w-5 h-5 animate-spin" />
          ) : (
            <Sparkles className="w-5 h-5" />
          )}
          {isGenerating ? "Sedang Menulis..." : "Buat Konten Promosi"}
        </button>
      </section>

      {generatedCaption && (
        <section className="bg-purple-50 border border-purple-100 p-5 rounded-2xl">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-purple-600" />
              Hasil Konten (Siap Posting)
            </h3>
            <button onClick={copyToClipboard} className="text-purple-700 bg-purple-100 hover:bg-purple-200 p-2 rounded-lg transition-colors flex items-center gap-1 text-xs font-bold">
              <Copy className="w-3 h-3" /> Salin
            </button>
          </div>
          <div className="bg-white p-4 rounded-xl border border-purple-100 text-slate-700 whitespace-pre-wrap text-sm leading-relaxed shadow-sm">
            {generatedCaption}
          </div>
        </section>
      )}
    </div>
  );
}
