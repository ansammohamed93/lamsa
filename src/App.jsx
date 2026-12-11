import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Services from "./pages/Services.jsx";
import Service from "./pages/Service.jsx";
import Looks from "./pages/Looks.jsx";
import Studio from "./pages/Studio.jsx";
import Reviews from "./pages/Reviews.jsx";
import Visit from "./pages/Visit.jsx";
import { useLang } from "./hooks/useLang.jsx";

export default function App() {
  const { dir } = useLang();
  return (
    <div className="app" dir={dir}>
      <a className="skip" href="#main">تخطَّ إلى المحتوى</a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:id" element={<Service />} />
          <Route path="/looks" element={<Looks />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/visit" element={<Visit />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
