import React, { useState, useRef } from 'react';

// --- DATA TOKOH ---
const allTokohData = [
  // DWITUNGGAL
  {
    id: "soekarno",
    name: "Ir. Soekarno",
    group: "Dwitunggal",
    role: "Proklamator & Presiden RI-1",
    shortDesc: "Sang orator ulung, penyusun dan pembaca teks Proklamasi.",
    description: "Tokoh sentral pergerakan. Ia mengusulkan Pancasila, menjadi Ketua PPKI, menyusun teks proklamasi di rumah Maeda, dan membacakannya pada 17 Agustus 1945.",
    image: "public/soekarno.jpg",
    quote: "Beri aku 10 pemuda niscaya akan kuguncangkan dunia."
  },
  {
    id: "hatta",
    name: "Mohammad Hatta",
    group: "Dwitunggal",
    role: "Proklamator & Wapres RI-1",
    shortDesc: "Pendamping setia Bung Karno & Bapak Koperasi.",
    description: "Tokoh golongan tua yang mendampingi Soekarno. Ia ikut menyusun dan menandatangani teks proklamasi atas nama bangsa Indonesia.",
    image: "public/Moh-Hatta.jpg",
    quote: "Indonesia merdeka bukan tujuan akhir, melainkan sasaran."
  },
  // BPUPKI
  {
    id: "radjiman",
    name: "Dr. Radjiman W.",
    group: "BPUPKI",
    role: "Ketua BPUPKI",
    shortDesc: "Pemimpin sidang perumusan dasar negara.",
    description: "Ketua BPUPKI yang membuka sidang dengan pertanyaan fundamental: 'Apa dasar negara Indonesia yang akan kita bentuk?'.",
    image: "public/dr-radjiman.jpg",
    quote: "-"
  },
  {
    id: "yamin",
    name: "Muhammad Yamin",
    group: "BPUPKI",
    role: "Perumus Dasar Negara",
    shortDesc: "Pengusul 5 asas dasar negara.",
    description: "Sastrawan dan ahli hukum yang mengusulkan lima asas dasar negara (Peri Kebangsaan dll) pada sidang pertama BPUPKI.",
    image: "public/muh-yamin.jpg",
    quote: "Cita-cita persatuan Indonesia itu bukan omong kosong."
  },
  {
    id: "soepomo",
    name: "Mr. Soepomo",
    group: "BPUPKI",
    role: "Ahli Hukum Adat",
    shortDesc: "Pencetus Negara Integralistik.",
    description: "Arsitek UUD 1945 yang mengemukakan gagasan negara integralistik (paham kekeluargaan) pada sidang BPUPKI.",
    image: "public/soepomo.jpg",
    quote: "-"
  },
  // GOLONGAN TUA
  {
    id: "soebardjo",
    name: "Ahmad Soebardjo",
    group: "Golongan Tua",
    role: "Menlu RI Pertama",
    shortDesc: "Diplomat penengah Rengasdengklok.",
    description: "Menjamin proklamasi akan dilaksanakan untuk membebaskan Soekarno-Hatta. Turut menyusun kalimat pertama teks proklamasi.",
    image: "public/soebardjo.jpg",
    quote: "-"
  },
  // GOLONGAN MUDA
  {
    id: "soekarni",
    name: "Soekarni",
    group: "Golongan Muda",
    role: "Aktivis Menteng 31",
    shortDesc: "Pengusul penandatanganan naskah.",
    description: "Penculik Rengasdengklok yang mengusulkan agar teks proklamasi ditandatangani 'atas nama bangsa Indonesia' oleh Soekarno-Hatta.",
    image: "public/soekarni.jpg",
    quote: "Revolusi harus dilaksanakan sekarang juga!"
  },
  {
    id: "wikana",
    name: "Wikana",
    group: "Golongan Muda",
    role: "Tokoh Pemuda",
    shortDesc: "Pendesak proklamasi tanpa Jepang.",
    description: "Berani berdebat dengan Soekarno menuntut kemerdekaan dideklarasikan segera tanpa campur tangan Jepang.",
    image: "public/wikana.jpg",
    quote: "-"
  },
  {
    id: "chaerul",
    name: "Chaerul Saleh",
    group: "Golongan Muda",
    role: "Pemimpin Pemuda",
    shortDesc: "Tokoh radikal penolak PPKI.",
    description: "Menolak proklamasi melalui PPKI karena dianggap badan buatan Jepang. Memimpin pengamanan saat proklamasi.",
    image: "public/chaerul.jpg",
    quote: "-"
  },
  // JEPANG
  {
    id: "maeda",
    name: "Laksamana Maeda",
    group: "Pihak Jepang",
    role: "Perwira AL Jepang",
    shortDesc: "Penyedia rumah aman.",
    description: "Bersimpati pada Indonesia dan meminjamkan rumahnya untuk perumusan naskah proklamasi agar aman dari Angkatan Darat Jepang.",
    image: "public/maeda.jpg",
    quote: "-"
  },
  {
    id: "koiso",
    name: "PM Koiso",
    group: "Pihak Jepang",
    role: "Perdana Menteri Jepang",
    shortDesc: "Pemberi Janji Kemerdekaan.",
    description: "Perdana Menteri yang memberikan janji kemerdekaan 'di kemudian hari' bagi Indonesia pada tahun 1944.",
    image: "public/koiso.jpg",
    quote: "-"
  },
  // PETUGAS
  {
    id: "latief",
    name: "Latief Hendraningrat",
    group: "Petugas Upacara",
    role: "Pengibar Bendera",
    shortDesc: "Pengerek Sang Saka Merah Putih.",
    description: "Komandan PETA yang mengamankan lokasi dan menjadi pengerek bendera saat proklamasi.",
    image: "public/latief.jpg",
    quote: "-"
  },
  {
    id: "suhud",
    name: "Suhud Sastro",
    group: "Petugas Upacara",
    role: "Pengibar Pendamping",
    shortDesc: "Penyiap tiang bendera.",
    description: "Menyiapkan tiang bendera bambu dan mendampingi Latief dalam pengibaran.",
    image: "public/suhud.jpg",
    quote: "-"
  },
  {
    id: "supratman",
    name: "W.R. Supratman",
    group: "Seniman",
    role: "Komposer",
    shortDesc: "Pencipta Indonesia Raya.",
    description: "Lagunya 'Indonesia Raya' menjadi lagu kebangsaan yang mengiringi pengibaran bendera.",
    image: "public/supratman.jpg",
    quote: "-"
  }
];

const categories = ["Semua", "Dwitunggal", "BPUPKI", "Golongan Muda", "Golongan Tua", "Pihak Jepang", "Petugas Upacara"];

// --- Komponen Modal ---
const ModalDetail = ({ tokoh, onClose }) => {
  if (!tokoh) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4 bg-sky-900/60 backdrop-blur-md transition-all duration-300">
      <div className="relative w-full md:max-w-4xl h-[90vh] md:h-auto md:max-h-[90vh] bg-white/95 backdrop-blur-xl md:rounded-3xl rounded-t-3xl shadow-2xl animate-slideUp md:animate-fadeInScale flex flex-col md:flex-row overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-300 via-cyan-400 to-blue-500 p-[2px] rounded-3xl -z-10 hidden md:block"></div>
        <div className="w-full md:w-2/5 h-64 md:h-auto relative shrink-0">
            <img src={tokoh.image} alt={tokoh.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-sky-900/80 via-transparent to-transparent"></div>
            <button onClick={onClose} className="absolute top-4 right-4 md:left-4 bg-black/30 hover:bg-black/50 text-white rounded-full p-2 backdrop-blur-md transition-all border border-white/40 shadow-sm z-20">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
        </div>
        <div className="w-full md:w-3/5 p-6 md:p-8 bg-gradient-to-br from-white to-sky-50 overflow-y-auto">
            <div className="mb-3 md:mb-4">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600 font-bold uppercase tracking-widest text-xs">
                {tokoh.group}
                </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800 mb-2 leading-tight">{tokoh.name}</h2>
            <p className="text-sky-600 text-sm mb-4 md:mb-6 italic">{tokoh.role}</p>
            <p className="text-slate-600 text-base md:text-lg font-light leading-relaxed mb-6 border-l-2 border-sky-400 pl-4">{tokoh.description}</p>
            {tokoh.quote !== "-" && (
                <div className="bg-sky-100/50 p-5 rounded-xl border border-sky-200 relative overflow-hidden shadow-sm mt-auto">
                    <div className="absolute -top-10 -right-10 w-24 h-24 bg-sky-300/30 blur-3xl rounded-full"></div>
                    <span className="text-4xl md:text-5xl text-sky-300 absolute -top-1 left-3 font-serif">“</span>
                    <p className="text-sky-800 italic text-center px-2 relative z-10 font-medium text-sm md:text-base">{tokoh.quote}</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

// --- Komponen Kartu ---
const Card = ({ data, onClick }) => (
  <div onClick={() => onClick(data)} className="group h-72 md:h-80 w-full perspective-1000 cursor-pointer">
    <div className="relative w-full h-full text-center transition-all duration-700 transform-style-3d group-hover:rotate-y-180 shadow-lg hover:shadow-sky-400/30 rounded-2xl">
      <div className="absolute inset-0 w-full h-full backface-hidden rounded-2xl overflow-hidden bg-white/40 backdrop-blur-md border border-white/60 group-hover:border-sky-400/50 transition-all shadow-sm">
        <img src={data.image} alt={data.name} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 grayscale group-hover:grayscale-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-sky-900/90 via-sky-900/20 to-transparent"></div>
        <div className="absolute top-3 right-3">
           <span className="bg-white/70 backdrop-blur-md text-sky-700 text-[10px] font-bold px-2 py-1 rounded-full border border-sky-200 shadow-sm">{data.group}</span>
        </div>
        <div className="absolute bottom-0 left-0 w-full p-4 md:p-5 text-left translate-y-2 group-hover:translate-y-0 transition-transform">
          <h3 className="text-lg md:text-xl font-bold text-white font-serif leading-tight drop-shadow-md">{data.name}</h3>
          <p className="text-sky-100 text-xs mt-1 truncate">{data.role}</p>
        </div>
      </div>
      <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 rounded-2xl overflow-hidden p-[1px] bg-gradient-to-br from-sky-300 via-cyan-400 to-blue-500 shadow-xl">
        <div className="h-full w-full bg-white/90 backdrop-blur-xl rounded-2xl p-6 flex flex-col justify-center items-center relative overflow-hidden">
            <div className="absolute -top-20 -left-20 w-40 h-40 bg-sky-300/40 blur-3xl rounded-full"></div>
            <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-cyan-300/40 blur-3xl rounded-full"></div>
            <div className="relative z-10 text-center">
                <h3 className="text-base md:text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-blue-800 mb-2 md:mb-3">{data.name}</h3>
                <p className="text-slate-600 text-xs leading-relaxed mb-4 md:mb-6 line-clamp-4 font-medium">{data.shortDesc}</p>
                <button className="px-4 py-2 md:px-5 md:py-2 bg-gradient-to-r from-sky-400 to-blue-500 hover:from-sky-500 hover:to-blue-600 text-white text-xs font-bold rounded-full transition-all shadow-md">Lihat Detail</button>
            </div>
        </div>
      </div>
    </div>
  </div>
);

// --- HALAMAN UTAMA ---
const Tokoh = () => {
  const [selectedTokoh, setSelectedTokoh] = useState(null);
  const [activeFilter, setActiveFilter] = useState("Semua");
  
  // --- REF & FUNGSI SCROLL ---
  const scrollContainerRef = useRef(null);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      const scrollAmount = 250; // Jarak geser
      if (direction === 'left') {
        current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  const filteredData = activeFilter === "Semua" 
    ? allTokohData 
    : allTokohData.filter(item => item.group === activeFilter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-sky-100 font-sans text-slate-700 selection:bg-sky-500 selection:text-white pb-20 relative overflow-hidden">
      
      {/* Background Blobs */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[20%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-sky-300/30 rounded-full blur-[80px] md:blur-[120px] animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] left-[10%] w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-cyan-200/40 rounded-full blur-[60px] md:blur-[100px] animate-pulse-slow delay-1000"></div>
      </div>

      {/* Header */}
      <div className="relative pt-16 md:pt-24 pb-8 md:pb-12 text-center px-4 z-10">
        <h1 className="text-4xl md:text-7xl font-serif font-black text-slate-800 mb-4 md:mb-6 tracking-tighter drop-shadow-sm animate-fadeIn">
          TOKOH <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 animate-gradient-x">PROKLAMASI</span>
        </h1>
        <p className="text-sky-900/70 max-w-xl mx-auto text-base md:text-lg font-light leading-relaxed animate-fadeIn delay-100 px-2">
          Menyelami jejak para visioner di bawah langit kemerdekaan Indonesia.
        </p>
      </div>

      {/* --- FILTER MENU DENGAN TOMBOL GESER (FIXED) --- */}
      <div className="sticky top-0 z-30 bg-white/70 backdrop-blur-lg border-b border-sky-100 mb-8 md:mb-10 py-3 md:py-4 shadow-sm">
        
        {/* Wrapper utama relatif agar tombol absolute mengacu ke sini */}
        <div className="max-w-7xl mx-auto px-4 relative flex items-center justify-center">
          
          {/* Tombol KIRI - Selalu Muncul (flex) */}
          <button 
            onClick={() => scroll('left')}
            className="absolute left-2 md:left-4 z-20 bg-white hover:bg-sky-500 hover:text-white text-sky-600 rounded-full p-2 md:p-3 shadow-lg border border-sky-200 transition-all active:scale-95 flex items-center justify-center"
            aria-label="Geser Kiri"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
          </button>

          {/* Container Scroll */}
          <div 
            ref={scrollContainerRef}
            className="flex overflow-x-auto no-scrollbar gap-2 md:gap-3 px-12 md:px-16 w-full scroll-smooth items-center"
            style={{ scrollBehavior: 'smooth' }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`flex-shrink-0 px-5 py-2 md:px-6 md:py-2.5 rounded-full text-xs md:text-sm font-bold transition-all duration-300 relative overflow-hidden whitespace-nowrap ${
                  activeFilter === cat 
                    ? "text-white shadow-md shadow-sky-400/30 scale-105 ring-2 ring-sky-300" 
                    : "bg-white text-sky-700 hover:text-sky-900 hover:bg-sky-50 border border-sky-100"
                }`}
              >
                {activeFilter === cat && (
                    <div className="absolute inset-0 bg-gradient-to-r from-sky-400 to-blue-500 -z-10"></div>
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
            {/* Spacer di akhir agar item terakhir tidak tertutup tombol kanan */}
            <div className="w-8 flex-shrink-0"></div>
          </div>

          {/* Tombol KANAN - Selalu Muncul (flex) */}
          <button 
            onClick={() => scroll('right')}
            className="absolute right-2 md:right-4 z-20 bg-white hover:bg-sky-500 hover:text-white text-sky-600 rounded-full p-2 md:p-3 shadow-lg border border-sky-200 transition-all active:scale-95 flex items-center justify-center"
            aria-label="Geser Kanan"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
          </button>
          
        </div>
        {/* Dekorasi Fade di Kiri Kanan (Opsional, agar terlihat list masuk ke bawah tombol) */}
        <div className="absolute top-0 left-0 bottom-0 w-12 bg-gradient-to-r from-white/80 to-transparent pointer-events-none z-10"></div>
        <div className="absolute top-0 right-0 bottom-0 w-12 bg-gradient-to-l from-white/80 to-transparent pointer-events-none z-10"></div>
      </div>

      {/* Grid Utama */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredData.map((tokoh) => (
            <div key={tokoh.id} className="animate-fadeInScale">
              <Card data={tokoh} onClick={setSelectedTokoh} />
            </div>
          ))}
        </div>
        {filteredData.length === 0 && (
          <div className="text-center py-20 text-sky-500/70 font-medium">Data tidak ditemukan.</div>
        )}
      </div>

      {/* Footer */}
      <div className="text-center mt-12 md:mt-20 text-sky-700/50 text-xs md:text-sm font-medium">
        &copy;IndoHistory. All rights reserved.
      </div>

      {/* Modal Render */}
      {selectedTokoh && (
        <ModalDetail tokoh={selectedTokoh} onClose={() => setSelectedTokoh(null)} />
      )}

      {/* Styles & Animations */}
      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 0.6s ease-out forwards; }
        
        @keyframes fadeInScale { from { opacity: 0; transform: scale(0.95); filter: blur(4px); } to { opacity: 1; transform: scale(1); filter: blur(0); } }
        .animate-fadeInScale { animation: fadeInScale 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        
        @keyframes slideUp { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .animate-slideUp { animation: slideUp 0.3s ease-out forwards; }

        .delay-100 { animation-delay: 0.1s; }
        @keyframes pulse-slow { 0%, 100% { opacity: 0.4; transform: scale(1); } 50% { opacity: 0.2; transform: scale(1.1); } }
        .animate-pulse-slow { animation: pulse-slow 8s ease-in-out infinite; }
        .delay-1000 { animation-delay: 1s; }
        .animate-gradient-x { background-size: 200% auto; animation: gradient-x 4s linear infinite; }
        @keyframes gradient-x { to { background-position: 200% center; } }
      `}</style>
    </div>
  );
};

export default Tokoh;