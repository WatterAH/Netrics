import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import CidrCalc from "./pages/CidrCalc";
import VlsmCalc from "./pages/VlsmCalc";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="cidr" element={<CidrCalc />} />
          <Route path="vlsm" element={<VlsmCalc />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
