import React, { useState, useRef, useEffect } from 'react';

// --- Komponen Audio Player Sederhana ---
const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const vinylGrooveStyle = {
    backgroundImage: 'repeating-radial-gradient(circle at center, #1e293b 0, #1e293b 1px, #0f172a 2px, #0f172a 3px)'
  };

  return (
    <div className={`w-full bg-white/80 backdrop-blur-sm rounded-2xl border p-6 flex flex-col md:flex-row items-center gap-8 transition-all duration-500 overflow-hidden relative ${isPlaying ? 'border-sky-400 shadow-[0_10px_30px_-10px_rgba(14,165,233,0.4)]' : 'border-slate-200/60 shadow-xl'}`}>
      
      <div className={`absolute inset-0 bg-gradient-to-r from-sky-400/20 via-blue-500/10 to-transparent opacity-0 transition-opacity duration-700 pointer-events-none ${isPlaying ? 'opacity-100' : ''}`}></div>

      {/* Vinyl Static */}
      <div className="relative shrink-0 cursor-pointer group z-10" onClick={togglePlay}>
        <div 
            style={vinylGrooveStyle}
            className={`w-36 h-36 rounded-full border-[6px] border-slate-800 flex items-center justify-center shadow-2xl overflow-hidden transition-transform duration-[3s] ease-linear ${isPlaying ? 'animate-spin' : 'group-hover:rotate-6'}`}
        >
           <div className="absolute inset-0 bg-gradient-to-tr from-white/30 via-transparent to-black/20 pointer-events-none z-20 rounded-full"></div>
           <div className="absolute inset-10 border border-slate-600/50 rounded-full z-10"></div>
           <div className="w-14 h-14 bg-gradient-to-br from-sky-600 to-blue-800 rounded-full border-2 border-white/80 z-30 flex items-center justify-center shadow-inner">
                <div className="w-4 h-4 bg-slate-100 rounded-full border border-slate-300 shadow-sm"></div>
           </div>
        </div>
      </div>

      <div className="flex-1 text-center md:text-left w-full space-y-5 z-10">
        <div>
            <h3 className="text-2xl font-bold text-slate-800 font-serif tracking-wide">Suara Proklamasi</h3>
            <div className="flex items-center justify-center md:justify-start gap-2 text-sky-700 mt-1">
                <span className="inline-block w-2 h-2 rounded-full bg-sky-500 animate-pulse"></span>
                <p className="font-medium text-sm">Ir. Soekarno - 17 Agustus 1945</p>
            </div>
        </div>
        
        <button 
          onClick={togglePlay}
          className={`group relative px-8 py-3 rounded-full font-bold shadow-lg transition-all duration-300 transform active:scale-95 overflow-hidden ${isPlaying ? "text-white shadow-sky-500/30" : "text-white hover:shadow-sky-600/30"}`}
        >
          <div className={`absolute inset-0 bg-gradient-to-r transition-all duration-300 ${isPlaying ? 'from-sky-600 to-blue-700' : 'from-sky-500 to-blue-600 group-hover:from-sky-600 group-hover:to-blue-700'}`}></div>
          <span className="relative flex items-center gap-3 justify-center">
            {isPlaying ? (
                <>
                 <span className="flex gap-1"><span className="w-1 h-4 bg-white rounded-full animate-pulse"></span><span className="w-1 h-4 bg-white rounded-full animate-pulse delay-75"></span></span> Jeda Rekaman
                </>
              ) : (
                <>
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 transition-transform group-hover:scale-110">
                   <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
                 </svg>
                 Putar Suara Asli
                </>
            )}
          </span>
        </button>

        <audio 
          ref={audioRef} 
          src="public/proklamasi.mp3" 
          onEnded={() => setIsPlaying(false)}
        />
      </div>
    </div>
  );
}

// --- HALAMAN UTAMA ---
const Galery = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => {
      setIsLoaded(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#f4f1ea] text-slate-700 p-4 pb-20 relative overflow-hidden">
      
      {/* Background Noise Texture Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-40 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3d3LnczLm9yZy8yMDAwL3N2ZyIgd2lkdGg9IjQwMCIgaGVpZ2h0PSI0MDAiPgo8ZmlsdGVyIGlkPSJub2lzZSIgeD0iMCUiIHk9IjAlIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIj4KPGZlVHVyYnVsZW5jZSBiYXNlRnJlcXVlbmN5PSIwLjY1IiByZXN1bHQ9Im5vaXNlIiAvPgo8ZmVDb2xvck1hdHJpeCB0eXBlPSJtYXRyaXgiIHZhbHVlcz0iMSAwIDAgMCAwIDEgMCAwIDAgMCAxIDAgMCAwIDAgMCAwIDAgMC40NSAwIiAvPgo8L2ZpbHRlcj4KPHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI25vaXNlKSIgLz4KPC9zdmc+')]"></div>

      <style>{`
        @keyframes gradient-flow {
          0% { background-position: 0% center; }
          100% { background-position: -200% center; }
        }
        .animate-gradient-flow {
          background-size: 200% auto;
          animation: gradient-flow 5s linear infinite;
        }
        .proclamation-paper {
            background-color: #fffcf5;
            background-image: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23a8a29e' fill-opacity='0.07' fill-rule='evenodd'/%3E%3C/svg%3E");
            box-shadow: 
                0 1px 2px rgba(0,0,0,0.07), 
                0 2px 4px rgba(0,0,0,0.07), 
                0 4px 8px rgba(0,0,0,0.07), 
                0 8px 16px rgba(0,0,0,0.07),
                0 16px 32px rgba(0,0,0,0.07), 
                0 32px 64px rgba(0,0,0,0.07);
            border-radius: 4px 2px 8px 3px;
        }
        .proclamation-paper::before {
            content: '';
            position: absolute;
            inset: 0;
            background-image: radial-gradient(circle at 20% 30%, rgba(0,0,0,0.02) 0%, transparent 50%),
                              radial-gradient(circle at 80% 70%, rgba(0,0,0,0.03) 0%, transparent 40%);
            pointer-events: none;
            border-radius: inherit;
        }
        .fade-in-up {
            opacity: 0;
            transform: translateY(30px);
            animation: fadeInUp 1s ease-out forwards;
        }
        @keyframes fadeInUp {
            to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className={`max-w-5xl mx-auto flex flex-col gap-14 mt-16 relative z-10 ${isLoaded ? 'fade-in-up' : 'opacity-0'}`}>
        
        {/* Header */}
        <div className="text-center space-y-6">
            <h1 className="text-5xl md:text-7xl font-serif font-black text-slate-900 tracking-tight leading-tight">
                GALERI{' '}
                <span className="bg-gradient-to-r from-sky-500 via-blue-600 via-sky-400 to-sky-500 bg-clip-text text-transparent animate-gradient-flow inline-block pb-2 drop-shadow-sm">
                  PROKLAMASI
                </span>
            </h1>
            <div className="flex items-center justify-center gap-4 opacity-60">
                <div className="h-px w-12 bg-slate-400"></div>
                <div className="w-2 h-2 rotated-45 bg-sky-600 transform rotate-45"></div>
                <div className="h-px w-12 bg-slate-400"></div>
            </div>
            <p className="text-slate-600 text-xl max-w-2xl mx-auto leading-relaxed font-light">
                Menyelami detik-detik bersejarah melalui naskah autentik dan rekaman suara asli kemerdekaan Republik Indonesia.
            </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            
            {/* Kertas Naskah */}
            <div className="relative group perspective">
                <div className="proclamation-paper p-10 md:p-14 relative transition-all duration-500 transform group-hover:-translate-y-2 group-hover:rotate-[0.5deg]">
                    {/* Pin Hiasan */}
                    <div className="absolute -top-5 left-1/2 -translate-x-1/2 flex flex-col items-center z-20">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-500 to-blue-800 border-4 border-[#f4f1ea] shadow-md flex items-center justify-center">
                            <div className="w-2 h-2 bg-sky-200 rounded-full"></div>
                        </div>
                        <div className="w-[2px] h-6 bg-gradient-to-b from-blue-800 to-transparent opacity-30 -mt-1"></div>
                    </div>
                    
                    <div className="font-serif text-slate-900 text-center space-y-8 relative z-10">
                        {/* Watermark Tahun */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10rem] font-black opacity-[0.04] pointer-events-none select-none text-slate-900 leading-none font-sans">
                            1945
                        </div>

                        <h2 className="text-4xl font-bold border-b-[3px] border-slate-800/80 pb-4 inline-block uppercase tracking-[0.25em] text-slate-800">Proklamasi</h2>
                        
                        {/* PERUBAHAN DI SINI: Text lebih kecil dan tidak berjarak (space-y-2) */}
                        <div className="space-y-2 text-lg md:text-xl leading-relaxed font-medium text-slate-800">
                            <p className="text-justify indent-12 first-letter:text-3xl first-letter:font-bold first-letter:mr-1">
                                Kami bangsa Indonesia dengan ini menjatakan Kemerdekaan Indonesia.
                            </p>
                            <p className="text-justify indent-12">
                                Hal-hal jang mengenai pemindahan kekoeasaan d.l.l., diselenggarakan dengan tjara saksama dan dalam tempo jang sesingkat-singkatnja.
                            </p>
                        </div>
                        
                        <div className="pt-14 flex flex-col items-end text-lg font-semibold text-slate-800">
                            <p>Djakarta, hari 17 boelan 8 tahoen 05</p>
                            <p className="mt-2 italic text-slate-600 font-normal">Atas nama bangsa Indonesia</p>
                            <p className="mt-8 font-bold text-4xl font-cursive transform -rotate-3 origin-bottom-right text-blue-900/80 drop-shadow-sm" style={{fontFamily: '"Brush Script MT", cursive'}}>Soekarno/Hatta</p>
                        </div>
                    </div>
                </div>
                {/* Efek lipatan sudut */}
                <div className="absolute bottom-0 right-0 w-12 h-12 bg-gradient-to-tl from-slate-300/40 to-transparent z-20 pointer-events-none rounded-tl-xl opacity-50 group-hover:opacity-0 transition-opacity"></div>
            </div>

            {/* Audio & Info Section */}
            <div className="flex flex-col gap-8 sticky top-12">
                <AudioPlayer />
                
                {/* Kartu Info Sejarah */}
                <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-slate-200/60 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-sky-200 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-sky-50 rounded-full blur-3xl -z-10 opacity-70 translate-x-10 -translate-y-10"></div>
                    
                    <div className="flex items-center gap-4 mb-6">
                         <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-100 to-blue-50 flex items-center justify-center text-sky-600 shadow-sm ring-1 ring-sky-100">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-7 h-7">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                            </svg>
                         </div>
                         <h4 className="font-bold text-slate-800 text-2xl font-serif">Konteks Sejarah</h4>
                    </div>
                    
                    <div className="space-y-4 text-slate-600 leading-relaxed text-lg">
                        <p>
                            Naskah ini diketik oleh <span className="font-semibold text-sky-700 bg-sky-50 px-1 rounded">Sayuti Melik</span> dari konsep tulisan tangan asli Bung Karno. Terdapat beberapa perubahan redaksional saat proses pengetikan.
                        </p>
                        <div className="h-px w-full bg-slate-100 my-4"></div>
                         <p>
                            Pembacaan bersejarah ini dilakukan secara sederhana di teras depan rumah Soekarno, di <span className="font-semibold text-sky-700 bg-sky-50 px-1 rounded">Jl. Pegangsaan Timur No. 56, Jakarta</span>, pada hari Jumat pukul 10.00 pagi.
                         </p>
                    </div>
                </div>
            </div>

        </div>
        
        {/* Footer */}
        <div className="text-center text-slate-500 text-sm mt-16 pb-8 opacity-80">
            <p>IndoHistory. All rights reserved.</p>
        </div>

      </div>
    </div>
  );
};

export default Galery;