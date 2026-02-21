import { useLoaderData, useSearchParams } from "react-router-dom";


const daftarProvinsi = [
  { id: 1, name: "Kepulauan Riau" },
  { id: 2, name: "DKI Jakarta" },
  { id: 3, name: "Bali" }
];

const daftarKabupaten = [
  { id: 1, name: "Batam", province_id: 1 },
  { id: 2, name: "Tanjung Pinang", province_id: 1 },
  { id: 3, name: "Jakarta Selatan", province_id: 2 },
  { id: 4, name: "Jakarta Barat", province_id: 2 },
  { id: 5, name: "Denpasar", province_id: 3 },
  { id: 6, name: "Badung", province_id: 3 }
];

const daftarKecamatan = [
  { id: 1, name: "Batam Kota", regency_id: 1 },
  { id: 2, name: "Batu Ampar", regency_id: 1 },
  { id: 3, name: "Bukit Bestari", regency_id: 2 },
  { id: 4, name: "Kebayoran Baru", regency_id: 3 },
  { id: 5, name: "Kebon Jeruk", regency_id: 4 },
  { id: 6, name: "Denpasar Selatan", regency_id: 5 },
  { id: 7, name: "Kuta", regency_id: 6 }
];


export async function loader({ request }) {
  const url = new URL(request.url);
  return {
    provId: url.searchParams.get("province") || "",
    kabId: url.searchParams.get("regency") || "",
    kecId: url.searchParams.get("district") || ""
  };
}

export default function Home() {
  const loaderData = useLoaderData();
  const [searchParams, setSearchParams] = useSearchParams();

  
  const pId = loaderData?.provId || "";
  const rId = loaderData?.kabId || "";
  const dId = loaderData?.kecId || "";

  
  const listKabupaten = daftarKabupaten.filter(item => item.province_id === Number(pId));
  const listKecamatan = daftarKecamatan.filter(item => item.regency_id === Number(rId));

  
  const provTerpilih = daftarProvinsi.find(p => p.id === Number(pId));
  const kabTerpilih = daftarKabupaten.find(r => r.id === Number(rId));
  const kecTerpilih = daftarKecamatan.find(d => d.id === Number(dId));

  
  const handleSelectionChange = (e) => {
    const { name, value } = e.target;
    const nextParams = new URLSearchParams(searchParams);
    
    if (name === "province") {
      value ? nextParams.set("province", value) : nextParams.delete("province");
      nextParams.delete("regency"); 
      nextParams.delete("district");
    } else if (name === "regency") {
      value ? nextParams.set("regency", value) : nextParams.delete("regency");
      nextParams.delete("district");
    } else if (name === "district") {
      value ? nextParams.set("district", value) : nextParams.delete("district");
    }
    
    setSearchParams(nextParams);
  };

  return (
    <div className="flex min-h-screen bg-white font-sans text-slate-800">
      
      
      <aside className="w-[340px] border-r border-slate-100 p-8 flex flex-col bg-white">
        
      
        <div className="flex items-center gap-3 mb-14">
          <div className="w-10 h-10 bg-[#E8F0FE] rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-[#4285F4]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
            </svg>
          </div>
          <h1 className="font-bold text-[17px] text-[#1E293B] tracking-tight">Frontend Assessment</h1>
        </div>

        <div className="flex-1 space-y-10">
          <div>
            <h4 className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-[0.15em] mb-8">Filter Wilayah</h4>
            
            <div className="space-y-7">
             
              <div className="space-y-2.5">
                <label className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider ml-1">Provinsi</label>
                <div className="relative group">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8]">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A2 2 0 013 15.382V5.618a2 2 0 011.447-1.838L9 2l6 3 5.447-2.724A2 2 0 0121 4.118v9.764a2 2 0 01-1.447 1.838L15 18l-6-3z"/></svg>
                  </span>
                  <select 
                    name="province" 
                    value={pId} 
                    onChange={handleSelectionChange}
                    className="w-full pl-11 pr-10 py-3.5 bg-white border border-[#CBD5E1] rounded-[18px] text-[14px] text-[#334155] appearance-none focus:border-[#4285F4] transition-all outline-none cursor-pointer"
                  >
                    <option value="">Pilih Provinsi</option>
                    {daftarProvinsi.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
              </div>

             
              <div className="space-y-2.5">
                <label className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider ml-1">Kota/Kabupaten</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8]">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                  </span>
                  <select 
                    name="regency" 
                    value={rId} 
                    onChange={handleSelectionChange}
                    disabled={!pId}
                    className="w-full pl-11 pr-10 py-3.5 bg-white border border-[#CBD5E1] rounded-[18px] text-[14px] text-[#334155] appearance-none focus:border-[#4285F4] transition-all outline-none disabled:bg-slate-50 disabled:text-slate-400 cursor-pointer"
                  >
                    <option value="">Pilih Kota/Kabupaten</option>
                    {listKabupaten.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                  </select>
                </div>
              </div>

            
              <div className="space-y-2.5">
                <label className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider ml-1">Kecamatan</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8]">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  </span>
                  <select 
                    name="district" 
                    value={dId} 
                    onChange={handleSelectionChange}
                    disabled={!rId}
                    className="w-full pl-11 pr-10 py-3.5 bg-white border border-[#CBD5E1] rounded-[18px] text-[14px] text-[#334155] appearance-none focus:border-[#4285F4] transition-all outline-none disabled:bg-slate-50 disabled:text-slate-400 cursor-pointer"
                  >
                    <option value="">Pilih Kecamatan</option>
                    {listKecamatan.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                  </select>
                </div>
              </div>
            </div>
          </div>

         
          <button 
            onClick={() => setSearchParams({})} 
            className="flex items-center justify-center gap-2 w-full py-4 border-[2px] border-[#4285F4] text-[#4285F4] rounded-[20px] text-[12px] font-extrabold uppercase tracking-widest hover:bg-[#4285F4] hover:text-white transition-all duration-300 active:scale-95"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/>
            </svg>
            Reset
          </button>
        </div>
      </aside>

     
      <main className="flex-1 flex flex-col bg-white">
        <header className="p-8">
          {/* Breadcrumb wajib class breadcrumb */}
          <nav className="breadcrumb flex items-center gap-2 text-[10px] font-bold text-[#94A3B8] uppercase tracking-[0.1em]">
            <span className="hover:text-[#4285F4] cursor-pointer">Indonesia</span>
            {provTerpilih && <><span className="text-slate-200">/</span><span>{provTerpilih.name}</span></>}
            {kabTerpilih && <><span className="text-slate-200">/</span><span>{kabTerpilih.name}</span></>}
            {kecTerpilih && <><span className="text-slate-200">/</span><span className="text-[#4285F4]">{kecTerpilih.name}</span></>}
          </nav>
        </header>

        <div className="flex-1 flex items-center justify-center p-12 text-center">
          {provTerpilih ? (
            <div className="space-y-6">
              <div>
                <p className="text-[10px] font-bold text-[#4285F4] uppercase tracking-[0.4em] mb-2">Wilayah Provinsi</p>
                <h2 className="text-6xl font-black text-[#1E293B] tracking-tighter">{provTerpilih.name}</h2>
              </div>
              {kabTerpilih && (
                <div className="pt-4 animate-in fade-in slide-in-from-bottom-2">
                  <p className="text-[10px] font-bold text-[#4285F4] uppercase tracking-[0.4em] mb-2">Kota / Kabupaten</p>
                  <h3 className="text-4xl font-bold text-[#334155] tracking-tight">{kabTerpilih.name}</h3>
                </div>
              )}
              {kecTerpilih && (
                <div className="pt-4 animate-in fade-in slide-in-from-bottom-4">
                  <p className="text-[10px] font-bold text-[#4285F4] uppercase tracking-[0.4em] mb-2">Level Kecamatan</p>
                  <h4 className="text-2xl font-semibold text-[#475569]">{kecTerpilih.name}</h4>
                </div>
              )}
            </div>
          ) : (
            <p className="text-slate-300 font-medium italic">Gunakan panel kiri untuk memfilter data wilayah.</p>
          )}
        </div>
      </main>
    </div>
  );
}