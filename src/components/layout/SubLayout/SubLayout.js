import { Outlet, useNavigate } from "react-router-dom";
import Header from '../../layout/Header/Header'

const SubLayout = () => {
  const navigate = useNavigate();

  return (
    <>
      <Header type="sub" onBack={() => navigate(-1)} />

      <main>
        <Outlet />
      </main>
      
    </>
  );
};

export default SubLayout;
