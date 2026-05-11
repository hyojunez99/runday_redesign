import "./BottomNav.scss";

import { NavLink } from "react-router-dom";

import {
  FiHome,
  FiBarChart2,
  FiAward,
  FiShoppingBag,
  FiUsers,
} from "react-icons/fi";

const menus = [
  {
    label: "홈",
    path: "/",
    icon: <FiHome />,
  },
  {
    label: "기록",
    path: "/record",
    icon: <FiBarChart2 />,
  },
  {
    label: "챌린지",
    path: "/challenge",
    icon: <FiAward />,
  },
  {
    label: "스토어",
    path: "/store",
    icon: <FiShoppingBag />,
  },
  {
    label: "크루",
    path: "/crew",
    icon: <FiUsers />,
  },
];

const BottomNav = () => {
  return (
    <nav className="bottom-nav">
      {menus.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          {item.icon}
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
};

export default BottomNav;
