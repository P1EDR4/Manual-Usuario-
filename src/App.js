import { Routes, Route } from 'react-router-dom';
import Home from './Components/Home';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import About from './Components/About';
import Guide from './Components/Guide';
import './App.css';
import './Components/custom-styles.css';

function App() {
  return (
    <div className="App bg-gray-900 text-white min-h-screen">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/guia" element={<Guide />} /> {/* Agregar la ruta */}
        </Routes>
        <About />
      </main>

      <Footer />
    </div>
  );
}

export default App;
