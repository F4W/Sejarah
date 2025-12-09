import React, { useEffect, useRef, useState } from 'react';

// --- HOOK ANIMASI (Sama seperti sebelumnya, ringan & performa tinggi) ---
const useElementOnScreen = (options) => {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const [entry] = entries;
      if (entry.isIntersecting) {
        setIsVisible(true);
      }
    }, options);

    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      if (containerRef.current) observer.unobserve(containerRef.current);
    };
  }, [containerRef, options]);

  return [containerRef, isVisible];
};

// --- KOMPONEN KARTU ---
const TimelineItem = ({ item, index }) => {
  const isEven = index % 2 === 0;
  const [ref, isVisible] = useElementOnScreen({ root: null, rootMargin: '0px', threshold: 0.15 });

  return (
    <div 
      ref={ref}
      className={`flex items-center w-full mb-16 relative ${
        isEven ? 'md:flex-row-reverse' : ''
      }`}
    >
      {/* Spacer */}
      <div className="hidden md:block w-5/12"></div>

      {/* TITIK NODES (Pusat) - Style "Water Drop" */}
      <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 md:translate-x-[-50%] flex items-center justify-center z-20">
        <div className={`relative flex items-center justify-center transition-all duration-700 ${isVisible ? 'scale-100' : 'scale-0'}`}>
          {/* Outer Glow */}
          <div className="absolute w-8 h-8 bg-sky-400 rounded-full blur-md opacity-50 animate-pulse"></div>
          {/* Inner Circle */}
          <div className="w-5 h-5 bg-gradient-to-br from-cyan-300 to-blue-600 rounded-full border-2 border-white shadow-[0_0_15px_rgba(14,165,233,0.6)]"></div>
        </div>
      </div>

      {/* KONTEN KARTU */}
      <div 
        className={`w-full pl-12 md:pl-0 md:w-5/12 transition-all duration-1000 ease-out ${
          isEven ? 'md:pr-16 text-right' : 'md:pl-16 text-left'
        } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
      >
        {/* Container Kartu dengan Efek Glassmorphism Biru */}
        <div className="group relative bg-white/60 backdrop-blur-xl p-6 rounded-2xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(14,165,233,0.2)] hover:border-sky-200 transition-all duration-500 overflow-hidden">
          
          {/* Watermark Angka Besar (Biru Sangat Muda) */}
          <div className={`absolute -bottom-6 text-[8rem] font-bold text-sky-900/5 select-none transition-transform duration-700 group-hover:scale-110 ${isEven ? '-left-6' : '-right-6'}`}>
            {index + 1}
          </div>

          {/* Badge Tahun */}
          <div className={`relative inline-block px-4 py-1 mb-4 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold tracking-widest uppercase shadow-sm ${isEven ? 'ml-auto' : 'mr-auto'}`}>
            {item.category}
          </div>

          {/* Gambar */}
          <div className="relative mb-5 overflow-hidden rounded-xl bg-slate-200 aspect-video shadow-inner group-hover:shadow-md transition-all">
             {/* Overlay Gradient Biru saat Hover */}
             <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
             
             {item.image ? (
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110" 
                />
             ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
                  <span className="text-4xl opacity-20">IMG</span>
                </div>
             )}
          </div>

          {/* Judul Artikel */}
          <h3 className="relative z-10 text-xl md:text-2xl font-bold text-slate-800 mb-2 leading-tight group-hover:text-blue-600 transition-colors">
            {item.title}
          </h3>

          {/* Garis Dekorasi Bawah */}
          <div className={`h-1.5 w-12 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-full mt-2 transition-all duration-500 group-hover:w-full ${isEven ? 'ml-auto' : ''}`}></div>
        </div>
      </div>
    </div>
  );
};

// --- KOMPONEN UTAMA ---
const ArticlesSection = ({ title }) => {
  const historyItems = [
    { title: "Jepang masuk ke Indonesia", category: "1942", image: "public/jepang.jpg" },
    { title: "Janji Koiso", category: "1944", image: "public/janji.jpg" },
    { title: "Pembentukan BPUPKI", category: "1 Mar 1945", image: "public/bpupki.jpg" },
    { title: "Sidang BPUPKI I", category: "29 Mei 1945", image: "public/sidang1.jpg" },
    { title: "Sidang BPUPKI II", category: "10 Jul 1945", image: "public/sidang 2.jpg" },
    { title: "Bom Hiroshima & Nagasaki", category: "6-9 Agu 1945", image: "public/bom.jpg" },
    { title: "Jepang Menyerah", category: "15 Agu 1945", image: "public/menyerah.jpg" },
    { title: "Rengasdengklok", category: "16 Agu 1945", image: "public/rengas.jpg" },
    { title: "Perumusan Teks Proklamasi", category: "16 Agu 1945", image: "public/proklamasi.jpg" }, 
    { title: "Proklamasi Kemerdekaan", category: "17 Agu 1945", image: "public/pembacaan.jpg" },
  ];

  return (
    <div className="relative py-24 min-h-screen bg-slate-50 text-slate-800 overflow-hidden font-sans selection:bg-cyan-200 selection:text-blue-900">
      
      {/* --- BACKGROUND DECORATION (Only Blue Tones) --- */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Bola cahaya biru di pojok kiri atas */}
        <div className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] bg-sky-200/40 rounded-full blur-[100px]"></div>
        {/* Bola cahaya biru di pojok kanan bawah */}
        <div className="absolute top-[40%] -right-[10%] w-[40vw] h-[40vw] bg-blue-200/30 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 max-w-6xl">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-28">
           <span className="inline-block py-1 px-3 rounded-full bg-blue-100/50 border border-blue-200 text-blue-600 text-xs font-bold tracking-[0.2em] uppercase mb-6 backdrop-blur-sm">
             Kronologi Sejarah
           </span>
           
           <h2 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight text-slate-900">
             <span className="bg-gradient-to-r from-blue-700 via-sky-500 to-blue-700 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-text">
               {title || "PROKLAMASI"}
             </span>
           </h2>

           <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
             Rangkaian peristiwa menuju gerbang kemerdekaan Indonesia.
           </p>
        </div>
        
        {/* --- TIMELINE CONTAINER --- */}
        <div className="relative">
          
          {/* GARIS TENGAH (Neon Blue Line) */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-[2px] h-full bg-slate-200 overflow-hidden">
             {/* Animasi Cahaya Mengalir di Garis */}
             <div className="absolute top-0 w-full h-[30%] bg-gradient-to-b from-transparent via-cyan-400 to-transparent animate-shimmer-down"></div>
          </div>

          {/* CSS Khusus untuk animasi garis mengalir */}
          <style>{`
            @keyframes shimmer-down {
              0% { transform: translateY(-100%); }
              100% { transform: translateY(400%); }
            }
            .animate-shimmer-down {
              animation: shimmer-down 4s linear infinite;
            }
            .animate-gradient-text {
              animation: shimmer 3s linear infinite;
            }
          `}</style>

          <div className="space-y-4">
            {historyItems.map((item, index) => (
              <TimelineItem key={index} item={item} index={index} />
            ))}
          </div>

          {/* FOOTER TIMELINE */}
          <div className="flex justify-center mt-24">
            <div className="w-3 h-3 bg-slate-300 rounded-full"></div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ArticlesSection;