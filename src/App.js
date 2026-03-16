import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import DeviceLogs from "./components/DeviceLogs";
import SendCommand from "./components/SendCommand";
import Navbar from "./components/Navbar";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {

  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Dashboard />} />

        <Route path="/logs" element={<DeviceLogs />} />

        <Route path="/command" element={<SendCommand />} />

      </Routes>

    </BrowserRouter>

  );
}

export default App;
