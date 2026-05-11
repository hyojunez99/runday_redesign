import { Outlet } from "react-router-dom";

import Header from "../Header/Header";
import BottomNav from "../BottomNav/BottomNav";

const MainLayout = () => {
  return (
    <div className="main-layout">
      <Header />

      <main>
        <Outlet />
      </main>

      <BottomNav />
    </div>
  );
};

export default MainLayout;
