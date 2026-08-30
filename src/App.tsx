import { BrowserRouter, Route, Routes } from "react-router-dom";

import DashboardLayout from "./components/layout/DashboardLayout";

import Dashboard from "./pages/Dashboard";
import JsonTool from "./pages/JsonTool";
import UuidTool from "./pages/UuidTool";
import Base64Tool from "./pages/Base64Tool";
import ColorTool from "./pages/ColorTool";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tools/json" element={<JsonTool />} />
          <Route path="/tools/uuid" element={<UuidTool />} />
          <Route path="/tools/base64" element={<Base64Tool />} />
          <Route path="/tools/color" element={<ColorTool />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}