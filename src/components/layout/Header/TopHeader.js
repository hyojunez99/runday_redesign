import React from "react";
import headerImg from "../../../assets/images/header-img.png";
import "./TopHeader.scss";

const TopHeader = () => {
  return (
    <header className="top-header">
      <img src={headerImg} alt="Header Background" className="header-bg-img" />
    </header>
  );
};

export default TopHeader;
