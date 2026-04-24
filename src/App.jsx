import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HajokListaja from "./components/HajokListaja";
import DenmarkStrait from "./components/DenmarkStrait";
import HajoReszletek from "./components/HajoReszletek";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<HajokListaja />} />
        <Route path="/csata/:nev" element={<DenmarkStrait />} />
        <Route path="/hajo/:nev" element={<HajoReszletek />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

