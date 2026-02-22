import {BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/welcome";


export default function Router() {
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home />} />
        </Routes>
    </BrowserRouter>
  );
}