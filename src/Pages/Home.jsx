import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const fullText = "Jejak Kolonial";

  // Logika Animasi Ketik Bolak-Balik
  useEffect(() => {
    let timer;
    const speed = isDeleting ? 100 : 200; 
    const pauseEnd = 2000; 
    const pauseStart = 500; 

    const handleTyping = () => {
      setText((current) => {
        if (isDeleting) {
          return fullText.substring(0, current.length - 1);
        } else {
          return fullText.substring(0, current.length + 1);
        }
      });
    };

    if (!isDeleting && text === fullText) {
      timer = setTimeout(() => setIsDeleting(true), pauseEnd);
    } else if (isDeleting && text === '') {
      timer = setTimeout(() => setIsDeleting(false), pauseStart);
    } else {
      timer = setTimeout(handleTyping, speed);
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, fullText]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden font-sans">
      
      {/* 1. BACKGROUND IMAGE */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: "url('https://www.bing.com/th/id/OIP.QyVTaowJYTFDuFeYmyIw1wHaFA?dpr=1,1&pid=ImgDetMain&o=7&rm=3')", 
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gray-900/70"></div>
      </div>

      {/* 2. KONTEN UTAMA */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
        
        {/* CARD UTAMA (NO STROKE / NO BORDER): 
            - Border dihapus sepenuhnya.
            - Hanya mengandalkan bg-black/50 dan backdrop-blur-md.
        */}
        <div className="max-w-4xl w-full p-6 md:p-12 rounded-3xl bg-black/50 backdrop-blur-md shadow-2xl">
          
          {/* Badge Tahun - Border dihapus juga */}
          <div className="inline-block px-3 py-1 mb-4 md:mb-6 rounded-full bg-white/10">
            <span className="text-[10px] md:text-sm font-medium tracking-widest text-gray-300 uppercase">
              1602 — 1942
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-4 md:mb-6 drop-shadow-lg font-serif min-h-[1.2em]">
            {text}
            <span className="animate-pulse text-white">|</span>
          </h1>

          <p className="text-sm sm:text-base md:text-xl text-gray-200 mb-8 md:mb-10 leading-relaxed max-w-2xl mx-auto font-light">
            Sebuah perjalanan visual menelusuri <span className="text-white font-semibold">tiga setengah abad</span> sejarah yang membentuk wajah Indonesia hari ini.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
            
            {/* Tombol Utama */}
            <Link 
              to="/timeline" 
              className="w-full sm:w-auto px-6 py-3 text-sm md:text-base bg-white text-gray-900 font-bold rounded-lg hover:bg-gray-200 transition-all duration-300 shadow-lg"
            >
              Mulai Penelusuran
            </Link>

            {/* Tombol Kedua: Outline dibuat sangat tipis/halus atau bisa diganti bg-white/10 */}
            <Link 
              to="/tokoh" 
              className="w-full sm:w-auto px-6 py-3 text-sm md:text-base bg-white/5 border border-white/30 text-white font-medium rounded-lg hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
            >
              Tokoh Sejarah
            </Link>

          </div>
        </div>

        <div className="absolute bottom-4 md:bottom-8 text-white/40 text-xs md:text-sm">
          <p>IndoHistory. All rights reserved.</p>
        </div>

      </div>
    </div>
  );
};

export default Home;