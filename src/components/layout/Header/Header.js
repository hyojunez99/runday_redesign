import "./Header.scss";

import { FiBell, FiMoon, FiSun } from "react-icons/fi";

import { useEffect, useState } from "react";

import AccountImg from "../../../assets/images/account-img.png";
import LogoImg from "../../../assets/images/logo-img.png";

const Header = () => {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");

      setDark(true);
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = dark ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", nextTheme);

    localStorage.setItem("theme", nextTheme);

    setDark(!dark);
  };

  return (
    <header className="header">
      <div className="header-left">
        <button className="icon-btn">
          <FiBell />
        </button>
      </div>

      <img src={LogoImg} alt="logo" />

      <div className="header-right">
        <button className="icon-btn" onClick={toggleTheme}>
          {dark ? <FiSun /> : <FiMoon />}
        </button>

        <button className="profile-btn">
          <img src={AccountImg} alt="profile" />
        </button>
      </div>
    </header>
  );
};

export default Header;
