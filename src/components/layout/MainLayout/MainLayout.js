import { Outlet } from "react-router-dom";
import Header from "../../layout/Header/Header";
import BottomNav from "../../layout/BottomNav/BottomNav";

const MainLayout = () => {
  return (
    <>
      <Header type="main" />

      <main >
        <Outlet />
      </main>

      <BottomNav />
    </>
  );
};

export default MainLayout;
