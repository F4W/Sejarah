// App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import Timeline from './Pages/Timeline';
import Tokoh from './Pages/Tokoh';
import Galery from './Pages/Galery'; 
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';

function App() {
  return (
    <Router>
      <Navbar />
      <main className="pt-20 min-h-screen bg-slate-50"> {/* Tambah bg-slate-50 disini */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/tokoh" element={<Tokoh />} />
          
          {/* GANTI INI: Gunakan huruf kecil '/galery' */}
          <Route path="/galery" element={<Galery />} />
          
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;