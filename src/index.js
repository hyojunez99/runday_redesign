import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./components/layout/MainLayout/MainLayout";
import SubLayout from "./components/layout/SubLayout/SubLayout";

import Home from "./pages/Home/Home";
import Record from "./pages/Record/Record";
import Challenge from "./pages/Challenge/Challenge";
import Store from "./pages/Store/Store";
import Crew from "./pages/Crew/Crew";
import Detail from "./pages/Detail/CrewDetail";

import "./assets/scss/global.scss";
import CrewDetail from "./pages/Detail/CrewDetail";
import StoreDetail from "./pages/Detail/StoreDetail";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <BrowserRouter>
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/record" element={<Record />} />
        <Route path="/challenge" element={<Challenge />} />
        <Route path="/store" element={<Store />} />
        <Route path="store/:id" element={<StoreDetail />} />
        <Route path="/crew" element={<Crew />} />
        <Route path="crew/:id" element={<CrewDetail />} />
      </Route>

      <Route element={<SubLayout />}>
        <Route path="/challenge/:id" element={<Detail />} />
      </Route>
    </Routes>
  </BrowserRouter>,
);
