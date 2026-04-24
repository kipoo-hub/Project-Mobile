import { useState } from "react";

// 🍔 Reusable Input - Food Order Style
const InputField = ({ label, name, value, onChange, error, placeholder, type = "text" }) => (
  <div className="mb-5 group">
    <div className="flex justify-between items-end mb-2 ml-1">
      <label className="text-xs font-bold uppercase tracking-widest text-orange-500 group-focus-within:text-orange-400 transition-colors">
        {label}
      </label>
      {error && <span className="text-[10px] font-bold text-red-500 animate-pulse uppercase">! {error}</span>}
    </div>
    <div className="relative">
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className={`w-full px-5 py-3.5 rounded-2xl border-2 transition-all duration-300 outline-none
          ${error 
            ? 'bg-red-50 border-red-200 text-red-900' 
            : 'bg-white border-slate-100 text-slate-800 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10'}`}
        placeholder={placeholder}
      />
    </div>
  </div>
);

// 🥤 Reusable Select - Menu & Payment
const SelectField = ({ label, name, value, onChange, options, error }) => (
  <div className="mb-5 group">
    <div className="flex justify-between items-end mb-2 ml-1">
      <label className="text-xs font-bold uppercase tracking-widest text-orange-500 group-focus-within:text-orange-400">
        {label}
      </label>
      {error && <span className="text-[10px] font-bold text-red-500 uppercase">! {error}</span>}
    </div>
    <div className="relative">
      <select
        name={name}
        value={value}
        onChange={onChange}
        className={`w-full px-5 py-3.5 rounded-2xl border-2 appearance-none transition-all duration-300 outline-none
          ${error 
            ? 'bg-red-50 border-red-200 text-red-900' 
            : 'bg-white border-slate-100 text-slate-800 focus:border-orange-500'}`}
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%23f97316\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'%3E%3C/path%3E%3C/svg%3E")', backgroundPosition: 'right 1.25rem center', backgroundSize: '1rem', backgroundRepeat: 'no-repeat' }}
      >
        <option value="">Pilih Opsi</option>
        {options.map((opt, i) => (
          <option key={i} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  </div>
);

export default function FoodOrderStore() {
  const [form, setForm] = useState({
    customerName: "",
    address: "",
    phone: "",
    menuItem: "",
    paymentMethod: "",
    notes: ""
  });

  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let err = {};
    if (!form.customerName) err.customerName = "Nama wajib diisi";
    if (!form.address) err.address = "Alamat pengiriman diperlukan";
    if (!form.phone) err.phone = "No. HP aktif diperlukan";
    else if (isNaN(form.phone)) err.phone = "Format HP salah";
    
    if (!form.menuItem) err.menuItem = "Pilih menu favoritmu";
    if (!form.paymentMethod) err.paymentMethod = "Pilih cara bayar";
    
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setResult(form);
    }
  };

  const isValid = form.customerName && form.address && form.phone && form.menuItem && form.paymentMethod;

  return (
    <div className="min-h-screen flex justify-center items-center bg-orange-50 p-4 font-sans antialiased text-slate-800">
      
      {/* 🍕 Decorative BG */}
      <div className="fixed inset-0 overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] bg-orange-200/50 rounded-full filter blur-[80px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-yellow-200/50 rounded-full filter blur-[80px]"></div>
      </div>

      <div className="w-full max-w-[1000px] grid lg:grid-cols-5 gap-0 bg-white rounded-[2.5rem] overflow-hidden shadow-2xl border border-orange-100">
        
        {/* Left Side: Branding */}
        <div className="hidden lg:flex lg:col-span-2 flex-col p-12 bg-orange-500 text-white">
          <div className="mb-auto">
            <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest rounded-full">Delivering Happiness</span>
            <h1 className="text-5xl font-black mt-6 leading-tight">
              Laper? <br />
              <span className="text-yellow-300">Pesen Aja!</span>
            </h1>
          </div>
          
          <div className="space-y-6">
            <p className="text-orange-100 font-medium leading-relaxed">
              Makanan hangat, bahan segar, dan sampai di depan pintu rumahmu kurang dari 30 menit.
            </p>
            <div className="flex gap-2">
                <div className="w-12 h-1.5 bg-yellow-300 rounded-full"></div>
                <div className="w-4 h-1.5 bg-orange-400 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="lg:col-span-3 p-8 md:p-12 relative">
          <header className="mb-8">
            <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight flex items-center gap-3">
              Formulir Pesanan
              <div className="h-1 w-10 bg-orange-500 rounded-full"></div>
            </h2>
          </header>

          <form onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-4">
               <InputField label="Nama Lengkap" name="customerName" value={form.customerName} onChange={handleChange} error={errors.customerName} placeholder="Contoh: Budi Santoso" />
               <InputField label="No. Handphone" name="phone" value={form.phone} onChange={handleChange} error={errors.phone} placeholder="0812xxxx" />
            </div>

            <InputField label="Alamat Lengkap" name="address" value={form.address} onChange={handleChange} error={errors.address} placeholder="Jl. Kenangan No. 45..." />
            
            <div className="grid md:grid-cols-2 gap-4">
              <SelectField 
                label="Pilih Menu" 
                name="menuItem" 
                value={form.menuItem} 
                onChange={handleChange} 
                options={["Nasi Goreng Spesial - Rp 25k", "Ayam Bakar Madu - Rp 30k", "Mie Aceh Kepiting - Rp 45k", "Sate Maranggi - Rp 40k", "Es Teh Manis Jumbo - Rp 5k"]} 
                error={errors.menuItem} 
              />
              <SelectField 
                label="Metode Bayar" 
                name="paymentMethod" 
                value={form.paymentMethod} 
                onChange={handleChange} 
                options={["Tunai (COD)", "OVO / Dana", "Transfer Bank", "ShopeePay"]} 
                error={errors.paymentMethod} 
              />
            </div>

            <button 
              disabled={!isValid}
              className={`w-full py-4 rounded-2xl font-bold text-white shadow-lg transition-all duration-300 mt-4
                ${isValid 
                  ? 'bg-orange-500 hover:bg-orange-600 hover:shadow-orange-200 hover:-translate-y-0.5 active:scale-95' 
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
            >
              Konfirmasi Pesanan Sekarang 🚀
            </button>
          </form>

          {/* Receipt Modal */}
          {result && (
            <div className="absolute inset-0 bg-white/95 backdrop-blur-md p-8 text-slate-800 flex flex-col justify-center animate-in fade-in zoom-in duration-300 z-20">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h3 className="text-2xl font-black text-slate-900">Pesanan Diterima!</h3>
                <p className="text-slate-500 text-sm">Order ID: #FOOD-{Math.floor(1000 + Math.random() * 9000)}</p>
              </div>
              
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 space-y-3">
                  <div className="flex justify-between text-sm"><span className="text-slate-400 font-medium">Pelanggan</span><span className="font-bold text-slate-700">{result.customerName}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-slate-400 font-medium">Menu</span><span className="font-bold text-orange-600">{result.menuItem}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-slate-400 font-medium">Bayar Via</span><span className="font-bold text-slate-700">{result.paymentMethod}</span></div>
                  <div className="pt-2 border-t border-dashed border-slate-200">
                    <p className="text-[11px] text-slate-400 text-center uppercase tracking-tighter">Kurir akan segera meluncur ke <br/> <span className="text-slate-600 font-bold">{result.address}</span></p>
                  </div>
              </div>
              
              <button 
                onClick={() => setResult(null)}
                className="mt-8 py-3 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-slate-800 transition-colors"
              >
                Pesan Menu Lain
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}