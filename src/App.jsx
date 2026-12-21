
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MusicPlayer from "./components/MusicPlayer";
import ScrollToTop from "./components/ScrollToTop";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Cake from "./pages/Cake";
import Letter from "./pages/Letter";
import Gallery from "./pages/Gallery";
import GiftBox from "./pages/GiftBox";
import Fireworks from "./pages/Fireworks";
import Surprise from "./pages/Surprise";


import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <div className="app">
        <MusicPlayer />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cake" element={<Cake />} />
          <Route path="/letter" element={<Letter />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/gift" element={<GiftBox />} />
          <Route path="/fireworks" element={<Fireworks />} />
          <Route path="/surprise" element={<Surprise />} />
          
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
