import { Outlet } from "react-router-dom";

import Header from "../Header/Header";
import BottomNav from "../BottomNav/BottomNav";
import TopHeader from "../Header/TopHeader";

const MainLayout = () => {
  return (
    <div className="main-layout">
      <TopHeader/>
      <Header />

      <main>
        <Outlet />
      </main>

      <BottomNav />
    </div>
  );
};

export default MainLayout;
