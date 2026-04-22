import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/navbar";
import Home from "./pages/home";
import Info from "./pages/info";
import Test from "./pages/test";
import Padres from "./pages/padres";
import Recursos from "./pages/recursos";
import Extra from "./pages/extra";
import Contacto from "./pages/contacto";
import Chatbot from "./components/Chatbot";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
}

function AppLayout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <ScrollToTop />
      <Navbar />
      <main className="flex-grow-1 container" style={{ paddingTop: '80px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/info" element={<Info />} />
          <Route path="/test" element={<Test />} />
          <Route path="/padres" element={<Padres />} />
          <Route path="/recursos" element={<Recursos />} />
          <Route path="/extra" element={<Extra />} />
          <Route path="/contacto" element={<Contacto />} />
        </Routes>
      </main>
      <footer className="footer-custom text-center">
        <div className="container">
          <p className="mb-0">© {new Date().getFullYear()} SafeRed | Seguridad Informática</p>
        </div>
      </footer>
      <Chatbot />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}